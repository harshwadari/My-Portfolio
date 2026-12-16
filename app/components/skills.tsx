"use client"

import { useState } from "react"
import {
  ArrowUpRight, BrainCircuit, Braces, Cloud, Database, Monitor, Network, Server, Wrench,
  type LucideIcon,
} from "lucide-react"
import type { IconType } from "react-icons"
import { FaAws, FaJava, FaLinux } from "react-icons/fa"
import { VscVscode } from "react-icons/vsc"
import {
  SiApachekafka, SiDocker, SiDrizzle, SiExpress, SiFastapi, SiGit, SiGithub, SiJavascript,
  SiKeras, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiNumpy, SiOpencv,
  SiPandas, SiPostgresql, SiPostman, SiPython, SiReact, SiRedis, SiScikitlearn,
  SiSpring, SiSpringboot, SiTailwindcss, SiTensorflow, SiTypescript,
} from "react-icons/si"
import { FadeIn } from "./ui/fade-in"

const filters = ["All", "Backend", "Machine Learning", "Frontend", "Databases", "Tools"] as const
type Filter = typeof filters[number]
type Skill = [name: string, logo: IconType | LucideIcon, color: string, usage: string, href?: string]
type Category = { title: string; icon: LucideIcon; filters: Filter[]; skills: Skill[] }

const building = "#currently-building"
const finance = "#project-personal-finance-tracker-title"
const prep = "#project-prepwise-ai-title"
const movies = "#project-movie-recommendation-title"
const mri = "/projects/brain-tumor"
const learning = ["Advanced Java", "Spring Boot", "Apache Kafka", "Redis", "System Design", "Distributed Systems"]
const primary = new Set(["Java", "Python", "Spring Boot", "PostgreSQL", "Apache Kafka"])

const categories: Category[] = [
  {
    title: "Programming Languages", icon: Braces, filters: ["Backend", "Machine Learning", "Frontend"],
    skills: [
      ["Java", FaJava, "text-orange-500", "Building the Distributed Event Processing System.", building],
      ["Python", SiPython, "text-blue-500", "MRI analysis, recommendation models and algorithm practice.", mri],
      ["JavaScript", SiJavascript, "text-yellow-500", "Client and server features in PrepWise AI.", prep],
      ["TypeScript", SiTypescript, "text-blue-500", "Typed React components and interactive graphics in this portfolio.", "#home"],
      ["SQL", Database, "text-sky-500", "Relational data for budgets and expenses in Personal Finance Tracker.", finance],
    ],
  },
  {
    title: "Backend Engineering", icon: Server, filters: ["Backend"],
    skills: [
      ["Spring Boot", SiSpringboot, "text-lime-500", "Building REST APIs and event-driven backend services.", building],
      ["Spring Framework", SiSpring, "text-green-500", "The application framework behind my Spring Boot services.", building],
      ["REST APIs", Network, "text-primary", "Exposing MRI segmentation and classification through FastAPI.", mri],
      ["FastAPI", SiFastapi, "text-teal-500", "Serving predictions from the MRI analysis pipeline.", mri],
      ["Node.js", SiNodedotjs, "text-green-500", "Backend runtime for PrepWise AI.", prep],
      ["Express.js", SiExpress, "text-foreground", "Handling API requests in PrepWise AI.", prep],
    ],
  },
  {
    title: "Databases & ORM", icon: Database, filters: ["Databases", "Backend"],
    skills: [
      ["PostgreSQL", SiPostgresql, "text-sky-600 dark:text-sky-400", "Personal Finance Tracker using Neon and Drizzle ORM.", finance],
      ["MySQL", SiMysql, "text-sky-500", "SQL queries and relational database design."],
      ["MongoDB", SiMongodb, "text-green-500", "Document storage for PrepWise AI.", prep],
      ["Drizzle ORM", SiDrizzle, "text-lime-600 dark:text-lime-400", "Database access for Personal Finance Tracker.", finance],
    ],
  },
  {
    title: "Distributed Systems", icon: Network, filters: ["Backend"],
    skills: [
      ["Apache Kafka", SiApachekafka, "text-foreground", "Distributed Event Processing System — In Progress.", building],
      ["Redis", SiRedis, "text-red-500", "Studying caching strategies for distributed services.", "#learning"],
    ],
  },
  {
    title: "Machine Learning", icon: BrainCircuit, filters: ["Machine Learning"],
    skills: [
      ["Scikit-learn", SiScikitlearn, "text-orange-400", "PCA, SVM and KNN for MRI classification.", mri],
      ["TensorFlow", SiTensorflow, "text-orange-500", "Brain Tumor MRI Segmentation using U-Net.", mri],
      ["Keras", SiKeras, "text-red-500", "U-Net model for segmenting brain tumors.", mri],
      ["OpenCV", SiOpencv, "text-blue-500", "Image preprocessing and region extraction for MRI analysis.", mri],
      ["Pandas", SiPandas, "text-indigo-600 dark:text-indigo-300", "Preparing movie metadata for recommendations.", movies],
      ["NumPy", SiNumpy, "text-blue-400", "Numerical arrays in the MRI processing pipeline.", mri],
    ],
  },
  {
    title: "Frontend", icon: Monitor, filters: ["Frontend"],
    skills: [
      ["React.js", SiReact, "text-cyan-500", "Interactive interfaces for PrepWise AI.", prep],
      ["Next.js", SiNextdotjs, "text-foreground", "Routing and static rendering for this portfolio.", "#home"],
      ["Tailwind CSS", SiTailwindcss, "text-sky-500", "Responsive layouts and light and dark themes in this portfolio.", "#home"],
    ],
  },
  {
    title: "DevOps & Cloud", icon: Cloud, filters: ["Tools"],
    skills: [
      ["Docker", SiDocker, "text-blue-500", "Containerized environments for backend development."],
      ["AWS", FaAws, "text-orange-500", "Cloud computing and infrastructure fundamentals."],
      ["Linux", FaLinux, "text-foreground", "Command-line development and environment setup."],
    ],
  },
  {
    title: "Developer Tools", icon: Wrench, filters: ["Tools"],
    skills: [
      ["Git", SiGit, "text-orange-600", "Branching and version control for this portfolio."],
      ["GitHub", SiGithub, "text-foreground", "Source code and documentation for my projects.", "#projects"],
      ["Postman", SiPostman, "text-orange-500", "Testing API requests and inspecting responses."],
      ["VS Code", VscVscode, "text-blue-500", "Editing and debugging application code."],
    ],
  },
]

function SkillCard({ category, index, wide }: { category: Category; index: number; wide: boolean }) {
  const [active, setActive] = useState(0)
  const [name, , , detail, href] = category.skills[active]
  const Icon = category.icon
  return (
    <FadeIn delay={index * 45} className={wide ? "lg:col-span-2" : ""}>
      <article
        className="skill-card flex h-full flex-col rounded-2xl border bg-card p-4 transition-colors xl:p-6"
        onPointerMove={event => {
          if (event.pointerType !== "mouse") return
          const card = event.currentTarget
          const bounds = card.getBoundingClientRect()
          card.style.setProperty("--mx", event.clientX - bounds.left + "px")
          card.style.setProperty("--my", event.clientY - bounds.top + "px")
        }}
      >
        <h3 className="mb-5 flex items-center gap-3 text-lg font-semibold tracking-tight">
          <Icon size={20} className="shrink-0 text-primary" />{category.title}
        </h3>
        <div className={`mb-4 grid gap-y-3 ${wide ? "grid-cols-3 lg:grid-cols-4" : category.skills.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
          {category.skills.map(([title, Logo, color], i) => (
            <button key={title} type="button" aria-pressed={active === i}
              onPointerEnter={event => { if (event.pointerType === "mouse") setActive(i) }}
              onClick={() => setActive(i)} onFocus={() => setActive(i)}
              className="group flex min-w-0 flex-col items-center gap-2 rounded-xl px-1 py-2 text-center text-xs font-medium text-muted-foreground hover:text-foreground aria-pressed:bg-accent aria-pressed:text-primary">
              <span className="flex h-12 items-center justify-center">
                <Logo aria-hidden="true" size={primary.has(title) ? 48 : 40}
                  className={`${color} transition-transform duration-200 motion-safe:group-hover:-translate-y-1`} />
              </span>
              <span className={primary.has(title) ? "font-bold text-foreground" : ""}>{title}</span>
              {learning.includes(title) && <span className="font-mono text-[10px] text-primary">Learning</span>}
            </button>
          ))}
        </div>
        <div className="mt-auto border-t pt-3 text-sm" aria-live="polite">
          <div key={name} className="skill-info">
            {href ? (
              <a href={href} className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
                {name} <ArrowUpRight size={14} />
              </a>
            ) : <strong className="text-primary">{name}</strong>}
            <p className="mt-1 min-h-[3.75rem] leading-5 text-muted-foreground">{detail}</p>
          </div>
        </div>
      </article>
    </FadeIn>
  )
}

export default function Skills() {
  const [filter, setFilter] = useState<Filter>("All")
  const visible = categories.filter(category => filter === "All" || category.filters.includes(filter))
  return (
    <section id="skills" className="bg-background py-20 text-foreground">
      <div className="portfolio-shell">
        <h2 className="mb-7 flex items-center gap-4 text-3xl font-bold sm:text-4xl">
          <span className="text-primary">03.</span> Skills &amp; Technologies
          <span className="hidden h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent sm:block" />
        </h2>
        <div role="group" aria-label="Filter skills" className="mb-8 flex flex-wrap gap-2">
          {filters.map(item => (
            <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}
              className="rounded-full border bg-card px-4 py-2.5 text-sm font-medium text-muted-foreground hover:border-primary/60 hover:text-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground">
              {item}
            </button>
          ))}
        </div>
        <div key={filter} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((category, i) => (
            <SkillCard key={category.title} category={category} index={i}
              wide={i === visible.length - 1 && visible.length % 3 === 2} />
          ))}
        </div>
        <div id="learning" className="surface-card mt-5 flex flex-wrap items-center gap-4 p-5 sm:p-6">
          <h3 className="mr-3 flex items-center gap-3 text-lg font-semibold">
            <span className="size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
            Currently Learning
          </h3>
          <ul className="flex flex-wrap gap-2">
            {learning.map(item => <li key={item} className="rounded-lg border bg-background/60 px-3 py-2 text-xs font-medium">{item}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
