import { unstable_cache } from "next/cache"
import { NextRequest } from "next/server"

const username = "harshwadari"
const dateKey = (ms: number) => new Date(ms).toISOString().slice(0, 10)
const day = 86400000
type Counts = Record<string, number>

async function request(url: string, query?: string, variables?: object, token?: string) {
  const response = await fetch(url, {
    method: query ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: query ? JSON.stringify({ query, variables }) : undefined,
    signal: AbortSignal.timeout(9500),
    cache: "no-store",
  })
  if (!response.ok) throw Error("Profile unavailable")
  return response
}

async function graphql<T>(url: string, query: string, variables: object, token?: string): Promise<T> {
  const json = await (await request(url, query, variables, token)).json()
  if (json.errors?.length || !json.data) throw Error("Incomplete GraphQL response")
  return json.data
}

function calendar(start: string, end: string, counts: Counts, sparse = false) {
  const result = []
  for (let t = Date.parse(start); t <= Date.parse(end); t += day) {
    const date = dateKey(t)
    const count = counts[date] ?? (sparse ? 0 : NaN)
    if (!Number.isInteger(count) || count < 0) throw Error("Incomplete calendar")
    result.push({ date, count, level: count >= 10 ? 4 : count >= 5 ? 3 : count >= 2 ? 2 : count })
  }
  return result
}

type LeetResult = {
  matchedUser: {
    submitStatsGlobal: { acSubmissionNum: {difficulty: string; count: number}[] }
    current: {submissionCalendar: string; activeYears: number[]}
    previous?: {submissionCalendar: string}
  }
  userContestRanking: {rating:number; attendedContestsCount:number} | null
  userContestRankingHistory: {attended:boolean; rating:number; contest:{title:string; startTime:number}}[]
}

async function leetcode(start: string, end: string) {
  const year = Number(end.slice(0,4))
  const previous = start.slice(0,4) === end.slice(0,4) ? "" :
    "previous: userCalendar(year: " + (year-1) + ") { submissionCalendar }"
  const result = await graphql<LeetResult>("https://leetcode.com/graphql", `
    query($username: String!, $year: Int!) {
      matchedUser(username: $username) {
        submitStatsGlobal { acSubmissionNum { difficulty count } }
        current: userCalendar(year: $year) { submissionCalendar activeYears }
        ${previous}
      }
      userContestRanking(username: $username) { rating attendedContestsCount }
      userContestRankingHistory(username: $username) { attended rating contest { title startTime } }
    }`, { username, year })
  const user = result.matchedUser
  const counts: Counts = {}
  for (const item of [user.current, user.previous]) {
    if (!item) continue
    const entries: Counts = JSON.parse(item.submissionCalendar)
    for (const [timestamp, count] of Object.entries(entries)) counts[dateKey(Number(timestamp)*1000)] = count
  }
  const solved = user.submitStatsGlobal.acSubmissionNum
  const difficulty = ["Easy","Medium","Hard"].map(name => {
    const entry = solved.find(row => row.difficulty === name)
    if (!entry || !Number.isInteger(entry.count)) throw Error("Missing difficulty")
    return { name, value: entry.count }
  })
  const history = result.userContestRankingHistory.filter(row => row.attended).map(row => ({
    name: row.contest.title, date: dateKey(row.contest.startTime*1000), rating: Math.round(row.rating),
  })).sort((a,b) => a.date.localeCompare(b.date))
  const ranking = result.userContestRanking
  return {
    platform: "leetcode" as const, difficulty, history, years: user.current.activeYears,
    rating: ranking ? Math.round(ranking.rating) : null, contests: ranking?.attendedContestsCount ?? history.length,
    days: calendar(start,end,counts,true), source: "LeetCode GraphQL",
  }
}

type Repo = {name:string; stars:number; forks:number; language:string | null}
type GitResult = {
  user: {
    createdAt: string
    pullRequests: {totalCount:number}
    repositories: {totalCount:number; nodes: {name:string; stargazerCount:number; forkCount:number; primaryLanguage:{name:string}|null}[]}
    contributionsCollection: {contributionCalendar:{weeks:{contributionDays:{date:string; contributionCount:number}[]}[]}}
  }
}

async function githubGraph(start: string, end: string, token: string) {
  const {user} = await graphql<GitResult>("https://api.github.com/graphql", `
    query($username:String!, $from:DateTime!, $to:DateTime!) {
      user(login:$username) {
        createdAt
        pullRequests { totalCount }
        repositories(first:100, privacy:PUBLIC, ownerAffiliations:[OWNER]) {
          totalCount nodes { name stargazerCount forkCount primaryLanguage { name } }
        }
        contributionsCollection(from:$from,to:$to) {
          contributionCalendar { weeks { contributionDays { date contributionCount } } }
        }
      }
    }`, {username,from:start+"T00:00:00Z",to:end+"T23:59:59Z"}, token)
  const counts: Counts = {}
  for (const week of user.contributionsCollection.contributionCalendar.weeks) {
    for (const d of week.contributionDays) counts[d.date] = d.contributionCount
  }
  if (user.repositories.totalCount !== user.repositories.nodes.length) throw Error("Use paginated REST")
  const repos = user.repositories.nodes.map(r => ({
    name:r.name, stars:r.stargazerCount, forks:r.forkCount, language:r.primaryLanguage?.name ?? null,
  }))
  return {repos, prs:user.pullRequests.totalCount, created:user.createdAt, counts, source:"GitHub GraphQL"}
}

async function githubPublic(start:string, end:string) {
  const api = "https://api.github.com"
  const owner = api+"/users/"+username
  const [profile, pulls, html] = await Promise.all([
    request(owner).then(r=>r.json()),
    request(api+"/search/issues?q=author:"+username+"+type:pr&per_page=1").then(r=>r.json()),
    Promise.all([...new Set([start.slice(0,4),end.slice(0,4)])].map(async year => {
      const page = await request("https://github.com/users/"+username+"/contributions?from="+year+"-01-01&to="+year+"-12-31")
      return page.text()
    })),
  ])
  const repos: Repo[] = []
  for (let page=1; repos.length<profile.public_repos; page++) {
    const rows = await (await request(owner+"/repos?per_page=100&page="+page)).json()
    if (!rows.length) throw Error("Incomplete public repositories")
    for (const r of rows) repos.push({name:r.name, stars:r.stargazers_count, forks:r.forks_count, language:r.language})
  }
  const counts: Counts = {}
  for (const page of html) {
    const totals = new Map<string,number>()
    for (const [,id,n] of page.matchAll(/<tool-tip[^>]*for="(contribution-day-[^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /gi)) {
      totals.set(id, /^no$/i.test(n) ? 0 : Number(n.replaceAll(",","")))
    }
    for (const [cell] of page.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)) {
      const date = cell.match(/data-date="([\d-]+)"/)?.[1]
      const id = cell.match(/id="(contribution-day-[^"]+)"/)?.[1]
      if (date && id && totals.has(id)) counts[date] = totals.get(id)!
    }
  }
  if (pulls.incomplete_results || !Number.isInteger(pulls.total_count)) throw Error("Incomplete PR count")
  return {repos, prs:pulls.total_count as number, created:profile.created_at as string, counts, source:"GitHub public profile & REST"}
}

async function github(start:string, end:string) {
  const token = process.env.GITHUB_TOKEN
  const result = token ? await githubGraph(start,end,token).catch(()=>githubPublic(start,end)) : await githubPublic(start,end)
  const {repos,counts,prs,created,source} = result
  const languages: Counts = {}
  for (const r of repos) if (r.language) languages[r.language] = (languages[r.language] ?? 0)+1
  const priority = ["brain-mri-tumor-segmentation-classification","AI_Resume_Analyzer"]
  const featured = [...repos].sort((a,b) =>
    Number(priority.includes(b.name))-Number(priority.includes(a.name)) || b.stars-a.stars).slice(0,2)
  const first = Number(created.slice(0,4))
  const years = Array.from({length:new Date().getUTCFullYear()-first+1},(_,i)=>first+i)
  return {
    platform:"github" as const, source, days:calendar(start,end,counts), years,
    repos:repos.length, prs, stars:repos.reduce((n,r)=>n+r.stars,0), featured,
    languages:Object.entries(languages).sort((a,b)=>b[1]-a[1]),
  }
}

// Cache only validated, successful responses. Failed revalidations leave the last good entry intact.
const load = unstable_cache(async (platform:string, year:number) => {
  const now = Date.now()
  const start = year ? year+"-01-01" : dateKey(now-364*day)
  const end = year && year < new Date(now).getUTCFullYear() ? year+"-12-31" : dateKey(now)
  const result = platform === "github" ? await github(start,end) : await leetcode(start,end)
  return {...result, updatedAt:new Date().toISOString()}
}, ["harshwadari-coding-v1"], {revalidate:21600})

export type Dashboard = Awaited<ReturnType<typeof load>>

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams
  const platform = params.get("platform")
  const year = Number(params.get("year") || 0)
  if ((platform !== "github" && platform !== "leetcode") || !Number.isInteger(year) ||
      (year !== 0 && (year < 2020 || year > new Date().getUTCFullYear()))) {
    return Response.json({error:"Invalid selection"},{status:400})
  }
  try {
    return Response.json(await load(platform,year), {headers:{"Cache-Control":"no-store"}})
  } catch {
    return Response.json({error:"Statistics temporarily unavailable"},{status:503})
  }
}
