"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { animate, motion, useReducedMotion } from "motion/react"
import { useTheme } from "next-themes"
import { ActivityCalendar, type Activity } from "react-activity-calendar"
import "react-activity-calendar/tooltips.css"
import {
  CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts"
import {
  Activity as Pulse, ArrowUpRight, CalendarDays, CheckCircle2, Code2, Flame, GitFork,
  GitPullRequest, Medal, Star, Trophy, BookOpen, type LucideIcon,
} from "lucide-react"
import { SiGithub, SiLeetcode, SiGeeksforgeeks } from "react-icons/si"
import type { Dashboard } from "../api/coding/route"
import { gfg, gfgDays } from "./gfg-stats"

const platforms = {
  leetcode: { title:"LeetCode", icon:SiLeetcode, href:"https://leetcode.com/u/harshwadari/" },
  github: { title:"GitHub", icon:SiGithub, href:"https://github.com/harshwadari" },
  gfg: { title:"GeeksforGeeks", icon:SiGeeksforgeeks, href:"https://www.geeksforgeeks.org/profile/harshwadari" },
}
type Platform = keyof typeof platforms
const tabs = Object.keys(platforms) as Platform[]
const palette: Record<string,string> = {Easy:"#34D399", Medium:"#FBBF24", Hard:"#F87171", School:"#93C5FD", Basic:"#A78BFA"}
const calendarTheme = {
  dark:["#182120","#134E4A","#0F766E","#14B8A6","#5EEAD4"],
  light:["#e6edeb","#a7e6dc","#57cabb","#149889","#095d56"],
}
const integer = new Intl.NumberFormat("en-US")
const date = (value:string) => new Date(value+"T00:00:00Z").toLocaleDateString("en-GB",{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"})
const total = (items:{value:number}[]) => items.reduce((n,d)=>n+d.value,0)

function NumberValue({ value }: { value:number|null }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  useEffect(()=>{
    if (reduce || value === null) return
    const animation = animate(0,value,{ duration:.65, ease:"easeOut", onUpdate:n=>{
      if (ref.current) ref.current.textContent = integer.format(Math.round(n))
    }})
    return ()=>animation.stop()
  },[reduce,value])
  return <span ref={ref}>{value === null ? "—" : integer.format(value)}</span>
}

type Metric = [string,number|null,LucideIcon]
function Stats({items}:{items:Metric[]}) {
  return <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
    {items.map(([label,n,Icon])=>
      <div className="surface-card group px-4 py-5 transition-colors hover:border-primary/50 sm:px-6" key={label}>
        <div className="flex items-center justify-between gap-1 text-xs text-muted-foreground sm:text-sm">
          {label}<Icon size={17} className="shrink-0 text-primary transition-transform group-hover:-translate-y-0.5" />
        </div>
        <div className="mt-3 font-mono text-2xl font-semibold tracking-tight sm:text-3xl"><NumberValue value={n} /></div>
      </div>
    )}
  </div>
}

function Panel({title,children}:{title:string;children:ReactNode}) {
  return <div className="surface-card min-w-0 p-4 sm:p-6">
    <h3 className="mb-4 text-lg font-semibold">{title}</h3>{children}
  </div>
}

function Difficulty({items}:{items:{name:string;value:number}[]}) {
  const [hover,setHover] = useState("")
  const selected = items.find(d=>d.name===hover)
  const data = items.map(d=>({...d,fill:palette[d.name],opacity:!hover || d.name===hover ? 1 : .35}))
  return <Panel title="Problems by difficulty">
    <div className="flex flex-col items-center gap-3 sm:flex-row lg:flex-col 2xl:flex-row">
      <div className="relative size-44 shrink-0">
        <PieChart width={176} height={176}>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={64} outerRadius={84}
            stroke="var(--card)" strokeWidth={3} cornerRadius={5} startAngle={90} endAngle={-270}
            onMouseEnter={(_,i)=>setHover(items[i].name)} onMouseLeave={()=>setHover("")} isAnimationActive={false} />
        </PieChart>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <strong className="font-mono text-3xl">{selected?.value ?? total(items)}</strong>
          <span className="text-xs text-muted-foreground">{selected?.name ?? "Solved"}</span>
        </div>
      </div>
      <div className="grid w-full grid-cols-3 gap-1 sm:grid-cols-1 lg:grid-cols-3 2xl:grid-cols-1">
        {items.map(d=><button type="button" key={d.name} onMouseEnter={()=>setHover(d.name)} onMouseLeave={()=>setHover("")}
          onFocus={()=>setHover(d.name)} onBlur={()=>setHover("")} onClick={()=>setHover(d.name)}
          className="flex flex-col items-center justify-between gap-1 rounded-lg p-1 text-xs hover:bg-muted sm:flex-row lg:flex-col 2xl:flex-row">
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{background:palette[d.name]}} />{d.name}</span>
          <strong className="font-mono">{d.value}</strong>
        </button>)}
      </div>
    </div>
  </Panel>
}

type Leet = Extract<Dashboard,{platform:"leetcode"}>
type Git = Extract<Dashboard,{platform:"github"}>

function Ratings({history}:{history:Leet["history"]}) {
  return <Panel title="Contest rating history">
    {!history.length ? <p>No rated contests yet.</p> :
      <div className="h-64 w-full text-xs text-muted-foreground">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <LineChart data={history} margin={{top:16,right:22,left:0,bottom:6}}>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 5" />
            <XAxis dataKey="date" tickFormatter={d=>date(d).slice(0,-5)} tickLine={false} tickMargin={10}
              minTickGap={20} axisLine={false} tick={{fill:"var(--subtle)"}} />
            <YAxis width={48} domain={["dataMin - 25","dataMax + 25"]} tickLine={false} axisLine={false} tick={{fill:"var(--subtle)"}} />
            <Tooltip cursor={{stroke:"var(--primary)",strokeDasharray:"3 4"}} content={({active,payload})=>{
              const point = payload?.[0]?.payload as Leet["history"][number] | undefined
              return active && point ? <div className="max-w-44 rounded-xl border bg-card p-3 text-foreground shadow-lg">
                <p className="font-semibold">{point.name}</p><p className="my-1">{date(point.date)}</p>
                <strong className="font-mono text-primary">Rating {point.rating}</strong>
              </div> : null
            }}/>
            <Line type="monotone" dataKey="rating" stroke="var(--primary)" strokeWidth={3} isAnimationActive={false}
              dot={{r:4,fill:"var(--card)",strokeWidth:2}} activeDot={{r:6,fill:"var(--primary)"}} />
          </LineChart>
        </ResponsiveContainer>
      </div>}
  </Panel>
}

function GitDetails({data}:{data:Git}) {
  const sum = data.languages.reduce((s,[,n])=>s+n,0)
  return <>
    <Panel title="Languages by repository">
      <p className="mb-5 text-xs text-muted-foreground">Primary language of each public repository</p>
      <div className="space-y-4">{data.languages.map(([name,n])=><div key={name}>
        <div className="mb-2 flex justify-between text-sm"><span>{name}</span><span className="font-mono text-muted-foreground">{n}</span></div>
        <div className="h-1.5 rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{width:(n/sum*100)+"%"}} /></div>
      </div>)}</div>
    </Panel>
    <Panel title="Featured repositories">
      <div className="grid gap-3">{data.featured.map(repo=>
        <a key={repo.name} href={platforms.github.href+"/"+repo.name} target="_blank" rel="noopener noreferrer"
          className="rounded-xl border bg-background/60 p-4 hover:border-primary/60">
          <div className="flex justify-between gap-3 font-medium text-primary"><span className="break-all">{repo.name}</span><ArrowUpRight className="shrink-0" size={18}/></div>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="mr-auto">{repo.language}</span><Star size={15}/>{repo.stars} stars <GitFork size={15}/>{repo.forks} forks
          </div>
        </a>)}</div>
    </Panel>
  </>
}

function summary(days:Activity[]) {
  let sum=0, active=0, best=0, run=0
  for (const d of days) {
    sum+=d.count
    run=d.count ? run+1 : 0
    if (d.count) active++
    best=Math.max(best,run)
  }
  return {sum,active,best}
}

function Calendar({days,platform,years,year,onYear}:{days:Activity[];platform:Platform;years:number[];year:number;onYear:(year:number)=>void}) {
  const {resolvedTheme}=useTheme()
  const {sum,active,best}=summary(days)
  const noun=platform==="github" ? "contribution" : "submission"
  const container=useRef<HTMLDivElement>(null)
  const [size,setSize]=useState(13)
  useEffect(()=>{
    const observer=new ResizeObserver(([entry])=>{
      const weeks=Math.ceil((days.length+new Date(days[0].date).getUTCDay())/7)
      setSize(Math.min(24,Math.max(11,Math.floor((entry.contentRect.width-44)/weeks)-4)))
    })
    if(container.current) observer.observe(container.current)
    return ()=>observer.disconnect()
  },[days])
  return <div className="surface-card min-w-0 p-4 sm:p-6">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h3 className="text-lg font-semibold">{platform==="github"?"Contribution calendar":"Submission calendar"}</h3>
      {platform==="gfg" ? <span className="text-xs text-muted-foreground">Codolio · 15 Jun – 15 Dec 2026</span> :
        <select aria-label="Calendar year" value={year} onChange={e=>onYear(Number(e.target.value))}
          className="rounded-lg border bg-background px-3 py-2 text-sm">
          <option value={0}>Last 365 days</option>
          {years.slice().sort((a,b)=>b-a).map(y=><option key={y}>{y}</option>)}
        </select>}
    </div>
    <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
      <span><b className="font-mono text-foreground">{integer.format(sum)}</b> {noun}s</span>
      <span><b className="font-mono text-foreground">{active}</b> active days</span>
      <span>Longest streak <b className="font-mono text-foreground">{best} days</b></span>
    </div>
    <div ref={container} className="max-w-full overflow-x-auto pb-2 text-xs text-muted-foreground">
      <ActivityCalendar data={days} blockSize={size} blockMargin={4} blockRadius={3} fontSize={12}
        theme={calendarTheme} colorScheme={resolvedTheme==="light"?"light":"dark"}
        showWeekdayLabels={["mon","wed","fri"]} showTotalCount={false}
        tooltips={{activity:{text:d=>date(d.date)+" · "+d.count+" "+noun+(d.count===1?"":"s")}}}/>
    </div>
  </div>
}

function DashboardBody({data,year,onYear}:{data:Dashboard|null;year:number;onYear:(year:number)=>void}) {
  const days=data?.days ?? gfgDays
  const {sum,active}=summary(days)
  const metrics:Metric[]=!data ? [
    ["Problems solved",total(gfg.difficulty),CheckCircle2],["Coding score",gfg.score,Code2],
    ["Institute rank",gfg.rank,Medal],["POTDs solved",gfg.potd,Flame],
  ] : data.platform==="leetcode" ? [
    ["Total solved",total(data.difficulty),CheckCircle2],["Contest rating",data.rating,Trophy],
    ["Contests attended",data.contests,Medal],["Active days",active,CalendarDays],
  ] : [
    ["Contributions",sum,Pulse],["Public repositories",data.repos,BookOpen],
    ["Stars received",data.stars,Star],["Pull requests",data.prs,GitPullRequest],
  ]
  return <>
    <Stats items={metrics}/>
    <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)]">
      {data?.platform==="github" ? <GitDetails data={data}/> : <>
        <Difficulty items={data?.difficulty ?? gfg.difficulty}/>
        {data ? <Ratings history={data.history}/> :
          <Panel title="Problem of the Day">
            <div className="flex items-center gap-3 rounded-xl bg-accent p-5 text-lg font-semibold text-primary">
              <Flame />{gfg.streak} day POTD streak
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border p-4">Longest streak<strong className="mt-2 block font-mono text-xl">{gfg.best} days</strong></div>
              <div className="rounded-xl border p-4">POTDs solved<strong className="mt-2 block font-mono text-xl">{gfg.potd}</strong></div>
            </div>
          </Panel>}
      </>}
    </div>
    <Calendar days={days} platform={data?.platform ?? "gfg"} years={data?.years ?? []} year={year} onYear={onYear}/>
    <p className="text-xs text-muted-foreground">{data ?
      data.source+" · Last updated "+new Date(data.updatedAt).toLocaleString("en-GB",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Kolkata"})+" IST"
      : "GeeksforGeeks score snapshot · "+gfg.verified+" · Calendar shows GeeksforGeeks submissions tracked by Codolio."}</p>
  </>
}

function Remote({platform,year,onYear}:{platform:Platform;year:number;onYear:(year:number)=>void}) {
  const [data,setData]=useState<Dashboard>()
  const [failed,setFailed]=useState(false)
  const [attempt,retry]=useState(0)
  useEffect(()=>{
    const controller=new AbortController()
    const url="/api/coding?platform="+platform+"&year="+year
    async function refresh() {
      try {
        const response=await fetch(url,{signal:controller.signal})
        if(!response.ok) throw Error()
        const next=await response.json()
        if(controller.signal.aborted) return
        setData(next)
        setFailed(false)
        try { localStorage.setItem(url,JSON.stringify(next)) } catch {}
      } catch {
        if(controller.signal.aborted) return
        try {
          const saved=JSON.parse(localStorage.getItem(url) || "null")
          if(saved?.platform===platform && saved.days?.length) setData(saved)
        } catch {}
        setFailed(true)
      }
    }
    refresh()
    const timer=setInterval(refresh,21600000)
    return ()=>{clearInterval(timer);controller.abort()}
  },[platform,year,attempt])
  return <>
    {failed && <div role="status" className="surface-card flex flex-wrap items-center justify-between gap-3 p-5 text-sm">
      {data ? "Showing the last saved statistics." : "Statistics are temporarily unavailable."}
      <button className="text-primary" onClick={()=>{setFailed(false);retry(attempt+1)}}>Retry</button>
      {year!==0 && <button className="text-primary" onClick={()=>onYear(0)}>Last 365 days</button>}
    </div>}
    {data ? <DashboardBody data={data} year={year} onYear={onYear}/> : !failed &&
      <div role="status" className="grid grid-cols-2 gap-4 motion-safe:animate-pulse lg:grid-cols-4">
        <span className="sr-only">Loading statistics</span>
        {[0,1,2,3].map(i=><div key={i} className="surface-card h-28"/>)}
        <div className="surface-card col-span-full h-72"/>
      </div>}
  </>
}

export default function CodingProfiles() {
  const [tab,setTab]=useState<Platform>("leetcode")
  const [year,setYear]=useState(0)
  const reduce=useReducedMotion()
  const profile=platforms[tab]
  function select(next:Platform) {setYear(0);setTab(next)}
  return (
    <section id="coding" className="bg-background py-20 text-foreground">
      <div className="portfolio-shell">
        <h2 className="flex items-center gap-4 text-3xl font-bold sm:text-4xl">
          <span className="text-primary">04.</span> Coding Activity
          <span className="hidden h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent sm:block"/>
        </h2>
        <p className="mt-4 text-muted-foreground">My journey through problem solving, competitive programming and software development.</p>
        <div className="my-7 flex w-full rounded-xl border bg-card p-1 sm:w-fit" role="tablist" aria-label="Coding platforms">
          {tabs.map((key,i)=>{
            const {icon:Icon,title}=platforms[key]
            return <button key={key} role="tab" id={"tab-"+key} aria-selected={tab===key} aria-controls="coding-panel"
              tabIndex={tab===key?0:-1} onClick={()=>select(key)}
              onKeyDown={e=>{
                if(!["ArrowRight","ArrowLeft","Home","End"].includes(e.key)) return
                e.preventDefault()
                const next=e.key==="Home"?tabs[0]:e.key==="End"?tabs[2]:tabs[(i+(e.key==="ArrowRight"?1:2))%3]
                select(next)
                document.getElementById("tab-"+next)?.focus()
              }}
              className="flex flex-1 flex-col items-center justify-center gap-2 rounded-lg px-1 py-3 text-[11px] font-medium text-muted-foreground hover:text-primary aria-selected:bg-accent aria-selected:text-primary sm:flex-row sm:px-6 sm:text-sm">
              <Icon size={18}/>{title}
            </button>
          })}
        </div>
        <motion.div key={tab} role="tabpanel" id="coding-panel" aria-labelledby={"tab-"+tab}
          initial={reduce?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.25}} className="grid grid-cols-1 gap-4">
          {tab==="gfg" ? <DashboardBody data={null} year={0} onYear={setYear}/> :
            <Remote key={year} platform={tab} year={year} onYear={setYear}/>}
        </motion.div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm">
          <a className="button-primary inline-flex items-center gap-2 px-4 py-3 font-medium" href={profile.href} target="_blank" rel="noopener noreferrer">
            View {profile.title} Profile <ArrowUpRight size={16}/>
          </a>
          <a href="https://codolio.com/profile/harshwadari" target="_blank" rel="noopener noreferrer"
            className="button-outline inline-flex items-center gap-2 px-4 py-3">
            View Complete Coding Profile on Codolio <ArrowUpRight size={16}/>
          </a>
        </div>
      </div>
    </section>
  )
}
