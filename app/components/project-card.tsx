import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, FileText, Github, Star, type LucideIcon } from "lucide-react"
import type { Project } from "../projects/data"
import { cn } from "@/lib/utils"

type ProjectActionProps = {
  href: string
  title: string
  label: string
  icon: LucideIcon
}

function ProjectAction({ href, title, label, icon: Icon }: ProjectActionProps) {
  if (!href) return null

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={title + " " + label}
      className="button-outline inline-flex min-h-10 items-center justify-center gap-1.5 px-2 text-sm font-medium lg:gap-2 lg:px-3">
      <Icon size={16} aria-hidden="true" />{label}
    </a>
  )
}

export default function ProjectCard({ project }: { project: Project }) {
  const { id, title, description, thumbnail, alt, tags, github, demo, details, featured, status } = project
  const titleId = "project-" + id + "-title"

  return (
    <article aria-labelledby={titleId}
      className={cn(
        "surface-card group flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-primary/50 focus-within:border-primary/60",
        featured && "md:grid md:grid-cols-[.9fr_1.1fr]"
      )}>
      <div className={cn(
        "relative h-44 overflow-hidden border-b bg-background sm:h-52",
        featured && "md:h-auto md:border-r md:border-b-0"
      )}>
        <div aria-hidden="true" className="hero-grid inset-0" />
        <Image src={thumbnail} alt={alt} fill loading="lazy"
          sizes="(min-width: 1440px) 625px, (min-width: 768px) 44vw, 88vw"
          className="object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
      </div>
      <div className={cn("flex min-w-0 flex-1 flex-col p-5 wrap-anywhere xl:p-6", featured && "lg:justify-center lg:p-8 xl:p-10")}>
        {(featured || status) && (
          <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-medium">
            {featured && (
              <span className="inline-flex items-center gap-1.5 font-mono tracking-wider text-primary uppercase">
                <Star size={15} fill="currentColor" aria-hidden="true" /> Featured
              </span>
            )}
            {status && <span className="text-muted-foreground">{status}</span>}
          </div>
        )}
        <h3 id={titleId} className={cn("scroll-mt-4 text-xl font-bold lg:text-2xl", featured && "lg:text-3xl")}>{title}</h3>
        <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
        <ul aria-label={title + " technologies"}
          className="flex flex-wrap gap-2 py-5">
          {tags.map(tag => (
            <li key={tag} className="rounded-lg border bg-background/60 px-2 py-1 font-mono text-xs text-primary xl:px-2.5">
              {tag}
            </li>
          ))}
        </ul>
        <div className={cn("mt-auto flex flex-wrap items-center gap-2 lg:gap-3", featured && "md:mt-0")}>
          <ProjectAction href={github} title={title} label="GitHub" icon={Github} />
          <ProjectAction href={demo} title={title} label="Live demo" icon={ArrowUpRight} />
          {details && (
            <Link href={details} aria-label={title + " project details"}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg text-sm font-medium text-primary hover:underline">
              <FileText size={16} aria-hidden="true" /> Details
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
