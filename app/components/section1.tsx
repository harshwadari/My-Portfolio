"use client"
import { type CSSProperties, useEffect, useRef, useState } from "react"
import { ChevronDown, Copy, X, ExternalLink, Download, Code2, Linkedin, Github, Mail } from "lucide-react"
import HeroVisual from "./hero-visual"
import { FadeIn } from "./ui/fade-in"

const roles = ["Backend Engineer", "Machine Learning Engineer"]
const descriptions = [
  "I build backend services and event-driven systems using Java, Spring Boot and Kafka, exploring distributed computing, caching and system design.",
  "I build machine learning pipelines for image segmentation, classification and recommendations, and serve predictions through FastAPI.",
]

export default function Section1() {
  const [ml, setMl] = useState(false)
  const [manual, setManual] = useState(false)
  const [paused, setPaused] = useState(false)
  const home = useRef<HTMLElement>(null)
  const index = Number(ml)

  useEffect(() => {
    if (manual || paused || !home.current) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let timer: ReturnType<typeof setInterval>
    let visible = false
    function sync() {
      clearInterval(timer)
      if (visible && !document.hidden && !reduced.matches) {
        timer = setInterval(() => setMl(current => !current), 12000)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(home.current)
    reduced.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    return () => {
      observer.disconnect()
      clearInterval(timer)
      reduced.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [manual, paused])

  return (
    <section
      onPointerMove={event => {
        if (event.pointerType !== "mouse") return
        const rect = event.currentTarget.getBoundingClientRect()
        const grid = event.currentTarget.querySelector<HTMLElement>(".hero-grid")
        grid?.style.setProperty("--mx", event.clientX - rect.left + "px")
        grid?.style.setProperty("--my", event.clientY - rect.top + "px")
      }}
      ref={home} id="home" className="relative w-full overflow-hidden bg-background">
      {/* Perspective grid */}
      <div className="absolute inset-0 hero-grid" />

      <div className="relative portfolio-shell grid grid-cols-1 min-h-[calc(100svh-4rem)] items-center gap-6 pt-12 pb-16 lg:grid-cols-2 lg:gap-10 lg:pt-6 lg:pb-20">
        {/* LEFT */}
        <FadeIn delay={100} className="col-span-1">
          <div>
            <p className="mb-4 flex items-center gap-2.5 text-xs font-medium text-muted-foreground sm:text-sm">
              <span className="size-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b98180] ring-4 ring-emerald-500/10" />
              Open to internships &amp; full-time opportunities · 2027
            </p>
            <h1 className="text-[clamp(2.6rem,5vw,3.8rem)] font-bold leading-tight text-foreground">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-primary to-highlight bg-clip-text text-transparent">
                Harsh Wadari
              </span>
            </h1>

            <p className="mt-4 text-[clamp(1.1rem,5vw,1.5rem)] font-medium">
              <span key={index} className="hero-role inline-block" style={{ "--letters": roles[index].length } as CSSProperties}>
                {roles[index]}<span aria-hidden="true" className="animate-pulse text-primary">|</span>
              </span>
            </p>
            <div className="mt-3 grid max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[18px]">
              {descriptions.map((description, i) => (
                <p key={i} className={i === index ? "hero-description col-start-1 row-start-1" : "invisible col-start-1 row-start-1"}>
                  {description}
                </p>
              ))}
            </div>

            {/* buttons */}
            <div className="mt-8 flex flex-wrap gap-3 text-sm sm:text-base">
              <a href="#projects" className="button-primary flex items-center gap-2 px-3 py-3 sm:px-6 font-medium">
                <Code2 size={18} />
                View My Work
              </a>

              <a
                href="https://drive.google.com/file/d/1pOArg3MmfwZaG7pQvGkgUHIeXUKZmoMZ/view?usp=sharing"
                className="flex items-center gap-2 button-outline px-3 py-3 sm:px-6"
              >
                <Download size={18} />
                Download Resume
              </a>
            </div>

            <div className="flex gap-4 mt-8">
              {/* LinkedIn */}
              <a
                aria-label="LinkedIn"
                href="https://www.linkedin.com/in/harsh-wadari/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition"
              >
                <Linkedin size={20} />
              </a>

              {/* GitHub */}
              <a
                aria-label="GitHub"
                href="https://github.com/harshwadari"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition"
              >
                <Github size={20} />
              </a>

              <EmailOptions />
            </div>
          </div>
        </FadeIn>

        <HeroVisual ml={ml} paused={paused}
          onSelect={next => { setManual(true); setMl(next) }}
          onInteract={() => setManual(true)}
          onPause={() => setPaused(!paused)}
        />
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full p-2 text-muted-foreground hover:text-primary">
        <ChevronDown className="motion-safe:animate-bounce" size={20} />
      </a>
    </section>
  )
}

const address = "harshwadari@gmail.com"

function EmailOptions() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [status, setStatus] = useState("")
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address)
      setStatus("Email copied")
    } catch {
      setStatus("Select the address above to copy it manually.")
    }
  }

  return (
    <>
      <button type="button" aria-label="Email Harsh" aria-haspopup="dialog"
        className="flex size-12 items-center justify-center rounded-full border text-muted-foreground hover:border-primary hover:text-primary"
        onClick={() => { setStatus(""); dialog.current?.showModal() }}>
        <Mail size={20} />
      </button>
      <dialog ref={dialog} aria-labelledby="email-title"
        className="surface-card fixed m-auto w-[min(90vw,24rem)] p-6 text-foreground backdrop:bg-black/50 backdrop:backdrop-blur-sm"
        onClick={event => {
          const rect = event.currentTarget.getBoundingClientRect()
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.current?.close()
        }}>
        <div className="flex items-center justify-between">
          <h2 id="email-title" className="text-xl font-semibold">Email Harsh</h2>
          <button type="button" aria-label="Close" className="rounded-lg p-2 hover:bg-accent" onClick={() => dialog.current?.close()}>
            <X size={18} />
          </button>
        </div>
        <p className="mb-5 select-all break-all text-sm text-muted-foreground">{address}</p>
        <div className="grid gap-3">
          {[
            ["Open Gmail", "https://mail.google.com/mail/?view=cm&fs=1&to=" + address],
            ["Open Outlook", "https://outlook.live.com/mail/0/deeplink/compose?to=" + address],
          ].map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              className="button-outline flex items-center justify-between px-4 py-3">
              {label}<ExternalLink size={16} />
            </a>
          ))}
          <button type="button" className="button-primary flex items-center justify-between px-4 py-3" onClick={copyAddress}>
            Copy email address<Copy size={16} />
          </button>
          <a href={"mailto:" + address} className="py-1 text-center text-sm text-muted-foreground hover:text-primary">Use email app</a>
        </div>
        <p role="status" className="text-center text-sm text-primary">{status}</p>
      </dialog>
    </>
  )
}
