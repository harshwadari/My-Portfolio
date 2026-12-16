"use client"

import { ArrowUp, Terminal, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { github, resume, SocialLinks } from "./social-links"

const replies = new Map([
  ["help", "whoami · location · status · about · skills · projects · resume · github · contact · clear"],
  ["whoami", "Harsh Wadari · Backend & Machine Learning Engineer"],
  ["location", "Mumbai, India"],
  ["status", "Open to opportunities — 2027"],
  ["about", "I’m Harsh, a Data Engineering student at the University of Mumbai. I build backend systems and machine learning solutions."],
  ["skills", "Java · Spring Boot · Kafka · PostgreSQL · Python · TensorFlow · React · TypeScript"],
])

function PortfolioTerminal() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [history, setHistory] = useState<string[]>(["Type help to list commands."])
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        if (dialog.current?.open) dialog.current.close()
        else dialog.current?.showModal()
      }
    }
    window.addEventListener("keydown", shortcut)
    return () => window.removeEventListener("keydown", shortcut)
  }, [])

  function run(command: string) {
    if (!command) return
    if (command === "clear") return setHistory([])
    if (command === "projects" || command === "contact") {
      dialog.current?.close()
      window.location.hash = command
      return
    }
    if (command === "resume" || command === "github") {
      window.open(command === "resume" ? resume : github, "_blank", "noopener,noreferrer")
      return
    }
    setHistory(previous => [...previous.slice(-4), "$ " + command, replies.get(command) ?? "Unknown command. Try help."])
  }

  return (
    <>
      <button onClick={() => dialog.current?.showModal()} className="button-outline inline-flex cursor-pointer items-center gap-2 px-4 py-2 text-sm">
        <Terminal size={16} /> Terminal <kbd className="hidden text-xs text-muted-foreground sm:inline">Ctrl + K</kbd>
      </button>
      <dialog ref={dialog} aria-label="Portfolio terminal" className="fixed inset-0 m-auto w-[min(92vw,36rem)] rounded-2xl border border-border bg-card p-5 font-mono text-sm text-foreground backdrop:bg-black/60">
        <div className="mb-4 flex items-center justify-between border-b border-border pb-3 text-primary">
          <span>harsh@portfolio:~</span>
          <button aria-label="Close terminal" onClick={() => dialog.current?.close()} className="cursor-pointer p-1"><X size={18} /></button>
        </div>
        <div aria-live="polite" className="space-y-2 break-words text-muted-foreground">
          {history.map((line, i) => <p key={i} className={line.startsWith("$") ? "text-primary" : ""}>{line}</p>)}
        </div>
        <form className="mt-4 flex items-center gap-2" onSubmit={event => {
          event.preventDefault()
          const form = event.currentTarget
          run(String(new FormData(form).get("command")).trim().toLowerCase())
          form.reset()
        }}>
          <span className="text-primary">$</span>
          <input autoFocus name="command" aria-label="Terminal command" maxLength={40} spellCheck={false} autoComplete="off" className="min-w-0 flex-1 p-1 text-base caret-primary" />
        </form>
      </dialog>
    </>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="portfolio-shell py-10">
        <div className="flex flex-wrap items-center justify-between gap-7">
          <div>
            <a href="#home" className="flex items-center gap-3 text-xl font-bold"><span className="font-mono text-primary">&lt;HW /&gt;</span> Harsh Wadari</a>
            <p className="mt-1 text-sm text-muted-foreground">Backend &amp; ML Engineering</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-4 text-sm">
            {["Home", "Projects", "About", "Coding", "Contact"].map(item =>
              <a key={item} href={"#" + item.toLowerCase()} className="hover:text-primary">{item}</a>)}
          </nav>
          <div className="flex gap-2"><SocialLinks /></div>
        </div>
        <div className="my-7 flex items-center justify-between gap-3">
          <PortfolioTerminal />
          <a href="#home" className="inline-flex items-center gap-2 text-sm hover:text-primary">Back to top <ArrowUp size={16} /></a>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Harsh Wadari. All rights reserved.</p>
          <p>Built with Next.js &amp; TypeScript · Deployed on Vercel</p>
        </div>
      </div>
    </footer>
  )
}
