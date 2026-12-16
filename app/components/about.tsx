"use client"

import { useEffect, useState, type ReactNode } from "react"
import {
  ArrowUpRight, BookOpen, BrainCircuit, BriefcaseBusiness, Film, Gamepad2,
  GraduationCap, MapPin, Music2, Server, Zap,
} from "lucide-react"
import { FaJava } from "react-icons/fa"
import { SiApachekafka, SiSpringboot } from "react-icons/si"
import { activity, type ActivityDay } from "./codolio-activity"
import { WorldMap } from "./world-map"
import { FadeIn } from "./ui/fade-in"

const interests = [
  { icon: Music2, name: "Music" },
  { icon: Gamepad2, name: "Gaming" },
  { icon: Film, name: "Cinema" },
]
const stack = [
  { icon: FaJava, name: "Java", use: "Event processing and concurrent workers" },
  { icon: SiSpringboot, name: "Spring Boot", use: "Backend services and REST endpoints" },
  { icon: SiApachekafka, name: "Apache Kafka", use: "Asynchronous event delivery between services" },
]
const focus = [
  { name: "Backend Engineering", icon: Server, items: ["REST APIs", "Distributed Systems", "Event Processing", "Database Design"] },
  { name: "Machine Learning", icon: BrainCircuit, items: ["Computer Vision", "Deep Learning", "Model Deployment", "Feature Engineering"] },
]

function Card({ children, delay, className = "" }: { children: ReactNode; delay: number; className?: string }) {
  return (
    <FadeIn delay={delay} className={className}>
      <div className="surface-card about-card h-full p-5 sm:p-6"
        onPointerMove={e => {
          if (e.pointerType !== "mouse") return
          const rect = e.currentTarget.getBoundingClientRect()
          e.currentTarget.style.setProperty("--mx", e.clientX - rect.left + "px")
          e.currentTarget.style.setProperty("--my", e.clientY - rect.top + "px")
        }}>
        {children}
      </div>
    </FadeIn>
  )
}

function LocalTime() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit",
    })
    const tick = () => setTime(clock.format(new Date()))
    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [])
  return <time className="font-mono text-lg text-primary">{time || "--:--:--"} IST</time>
}

function Interests() {
  const [selected, select] = useState("")
  return (
    <div className="mt-6 flex items-center gap-2">
      {interests.map(({ icon: Icon, name }) => (
        <button key={name} type="button" aria-label={name} title={name}
          className="rounded-full border p-3 text-muted-foreground transition hover:-translate-y-0.5 hover:border-primary hover:text-primary focus:text-primary"
          onPointerEnter={() => select(name)} onPointerLeave={() => select("")}
          onFocus={() => select(name)} onBlur={() => select("")} onClick={() => select(name)}>
          <Icon size={17} />
        </button>
      ))}
      <span className="ml-1 text-sm text-primary">{selected}</span>
    </div>
  )
}

function Building() {
  const [hint, setHint] = useState("")
  return (
    <Card delay={100}>
      <h3 id="currently-building" className="flex scroll-mt-12 items-center gap-3 text-lg font-semibold">
        <span className="ml-1 size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15 motion-safe:animate-pulse" />
        Currently Building
      </h3>
      <h4 className="mt-3 text-xl font-semibold text-primary">Distributed Event Processing System</h4>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        Building an event-driven backend to explore asynchronous processing, message delivery and fault tolerance.
      </p>
      <div className="relative mt-4 flex flex-wrap gap-2">
        {stack.map(({ icon: Icon, name, use }) => (
          <button key={name} type="button" aria-label={name + " — " + use}
            onPointerEnter={() => setHint(use)} onPointerLeave={() => setHint("")}
            onFocus={() => setHint(use)} onBlur={() => setHint("")} onClick={() => setHint(use)}
            className="flex items-center gap-2 rounded-lg border bg-background/60 px-3 py-2 text-xs font-medium hover:border-primary/60 focus:border-primary">
            <Icon size={16} className="text-primary" />{name}
          </button>
        ))}
        {hint && <span className="pointer-events-none absolute bottom-full left-0 mb-2 rounded-lg border bg-background px-3 py-2 text-xs shadow-lg">{hint}</span>}
      </div>
    </Card>
  )
}

function Activity({ days }: { days: ActivityDay[] }) {
  const [day, setDay] = useState<ActivityDay>()
  return (
    <div className="group block rounded-lg" onPointerLeave={() => setDay(undefined)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Problem Solving</h3>
        <a href="#coding" aria-label="View coding profiles" className="p-1 text-primary hover:-translate-y-0.5"><ArrowUpRight size={18} /></a>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-40 text-sm text-muted-foreground">
          <strong className="block font-mono text-3xl font-semibold text-primary">1000+</strong>
          problems solved across coding platforms
        </p>
        {days.length > 0 ? (
          <a href="#coding" className="min-w-44 max-w-60 flex-1">
            <div className="grid grid-flow-col grid-rows-7 gap-[3px]">
              {days.map(d => (
                <span key={d.date} onPointerEnter={() => setDay(d)}
                  className="h-2.5 rounded-[2px] hover:ring-1 hover:ring-primary"
                  style={{ backgroundColor: d.level ? "color-mix(in srgb, var(--primary) " + (d.level * 23 + 8) + "%, var(--card))" : "var(--secondary)" }}
                />
              ))}
            </div>
            <p className="mt-2 font-mono text-[10px] text-muted-foreground">
              {day ? day.date + " · " + day.count + (day.count === 1 ? " submission" : " submissions") : "Codolio · Aug 26 – Dec 15, 2026"}
            </p>
          </a>
        ) : <span className="text-sm text-primary">Coding Profiles</span>}
      </div>
      <a href="https://codolio.com/profile/harshwadari" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs text-primary hover:underline">Live Codolio profile <ArrowUpRight size={13} /></a>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="portfolio-shell">
        <FadeIn>
          <h2 className="mb-9 flex items-center gap-4 text-4xl font-bold">
            <span className="text-primary">01.</span> About Me
            <span className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
          </h2>
        </FadeIn>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)]">
          <div className="flex min-w-0 flex-col gap-5">
            <Card delay={50} className="flex-1">
              <div className="flex h-full flex-col justify-center sm:p-3">
                <div className="space-y-5 text-base leading-relaxed text-muted-foreground xl:text-lg">
                  <p className="text-xl leading-relaxed text-foreground sm:text-2xl">
                    I&apos;m <strong className="text-primary">Harsh Wadari</strong>, a final-year Data Engineering student at the University of Mumbai, graduating in 2027.
                  </p>
                  <p>I&apos;m fascinated by how software works behind the scenes — how APIs handle requests, how distributed systems recover from failures, and how machine learning models learn from data.</p>
                  <p>I enjoy building backend systems with Java and Spring Boot, experimenting with machine learning, and solving algorithmic problems in Python.</p>
                  <p>Beyond coding, you&apos;ll usually find me watching movies, playing video games, or exploring something new in technology.</p>
                </div>
                <Interests />
              </div>
            </Card>
            <Card delay={150}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 font-semibold"><MapPin size={17} className="text-primary" />Mumbai, India</div>
                  <LocalTime />
                  <div className="flex items-center gap-2 text-muted-foreground"><GraduationCap size={17} />Graduating 2027</div>
                  <div className="flex items-center gap-2 text-muted-foreground"><BriefcaseBusiness size={17} />Open to opportunities</div>
                </div>
                <div className="mx-auto w-full min-w-44 max-w-80 flex-1">
                  <WorldMap />
                </div>
              </div>
            </Card>
          </div>
          <div className="grid min-w-0 gap-5">
            <Building />
            <Card delay={200}>
              <h3 className="flex items-center gap-2 text-lg font-semibold"><BookOpen className="text-primary" size={18} />Currently Learning</h3>
              <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                {["Advanced Java and concurrency","Distributed systems","System design","Redis and caching"].map(item =>
                  <li key={item} className="flex gap-2"><span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />{item}</li>)}
              </ul>
            </Card>
            <Card delay={250}>
              <h3 className="flex items-center gap-2 text-lg font-semibold"><Zap className="text-primary" size={18} />Engineering Focus</h3>
              <div className="mt-4 grid gap-4 min-[440px]:grid-cols-2">
                {focus.map(({name, icon: Icon, items}) => (
                  <div key={name}>
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-primary"><Icon size={16} />{name}</h4>
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      {items.map(item => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>
            <Card delay={300}><Activity days={activity} /></Card>
          </div>
        </div>
      </div>
    </section>
  )
}
