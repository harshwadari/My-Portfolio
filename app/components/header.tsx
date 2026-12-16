"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"

const sections = [
  ["home", "Home"],
  ["about", "About"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["coding", "Coding Profiles"],
  ["education", "Education"],
  ["contact", "Contact"],
]

export default function Header() {
  const pathname = usePathname()
  const [active, setActive] = useState("home")
  const [compact, setCompact] = useState(false)
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id))
    let frame = 0
    function update() {
      frame = 0
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const ratio = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0
      if (progress.current) progress.current.style.transform = "scaleX(" + ratio + ")"
      setCompact(window.scrollY > 24)
      if (pathname !== "/") return

      let current = "home"
      for (const section of targets) {
        if (section && section.getBoundingClientRect().top <= window.innerHeight * .32 + 64) {
          current = section.id
        }
      }
      setActive(ratio >= .999 ? "contact" : current)
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    schedule()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [pathname])

  const current = pathname === "/" ? active : "projects"

  return (
    <header
      className="sticky top-0 z-50 h-16"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={event => {
        if (open && event.key === "Escape") {
          setOpen(false)
          trigger.current?.focus()
        }
      }}
    >
      <div className={`relative border-b backdrop-blur-xl transition-all duration-300 ${
        compact || open ? "h-14 border-border bg-card/95 shadow-lg shadow-black/5" : "h-16 border-transparent bg-background/80"
      }`}>
        <div className="portfolio-shell flex h-full items-center justify-between">
          <Link href="/#home" onClick={() => setOpen(false)} className="group flex gap-1 font-mono text-xl font-bold tracking-tight">
            <span className="text-primary transition-transform group-hover:-translate-x-1">&lt;</span>
            HW
            <span className="text-primary transition-transform group-hover:translate-x-1">&gt;</span>
          </Link>

          <nav
            id="site-nav"
            aria-label="Main"
            className={`absolute inset-x-0 top-full flex-col gap-1 border-b bg-card p-4 shadow-xl lg:static lg:flex lg:flex-row lg:items-center lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none ${
              open ? "flex max-lg:animate-in max-lg:fade-in max-lg:slide-in-from-top-2 max-lg:duration-200 max-h-[80dvh] overflow-y-auto" : "hidden"
            }`}
          >
            {sections.map(([id, label]) => (
              <Link
                key={id}
                href={`/#${id}`}
                aria-current={current === id ? "location" : undefined}
                onClick={() => setOpen(false)}
                className="group relative rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-primary aria-[current]:text-primary max-lg:aria-[current]:bg-accent"
              >
                {label}
                <span className={`absolute inset-x-3 bottom-0 hidden h-0.5 rounded-full bg-primary transition-transform duration-300 lg:block ${current === id ? "scale-x-100" : "scale-x-0"}`} />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              ref={trigger}
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => {
                setOpen(!open)
                if (!open) requestAnimationFrame(() => document.querySelector<HTMLElement>("#site-nav a")?.focus())
              }}
              className="rounded-lg p-2 hover:bg-accent lg:hidden"
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        <div ref={progress} style={{ transform: "scaleX(0)" }} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-primary to-highlight" />
      </div>
    </header>
  )
}
