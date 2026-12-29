import { ArrowUpRight, Github } from "lucide-react"
import { projects } from "../projects/data"
import { github } from "./social-links"
import ProjectCard from "./project-card"
import { FadeIn } from "./ui/fade-in"

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-background py-16 sm:py-20">
      <div className="portfolio-shell">
        <FadeIn className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <h2 id="projects-heading" className="flex items-center gap-4 text-3xl font-bold sm:flex-1 sm:text-4xl">
            <span className="text-primary">02.</span> Projects
            <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent sm:block" />
          </h2>
          <a href={github} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg py-2 text-sm font-medium text-primary hover:underline hover:underline-offset-4">
            <Github size={17} aria-hidden="true" />
            <span className="max-[380px]:sr-only">GitHub profile</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </FadeIn>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <FadeIn key={project.id} delay={Math.min(index, 3) * 60}
              className={project.featured ? "md:col-span-full" : ""}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
