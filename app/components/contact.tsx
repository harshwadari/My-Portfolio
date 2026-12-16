"use client"

import { useRef, useState } from "react"
import { Check, Copy, LoaderCircle, MapPin, Send } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Toaster, toast } from "sonner"
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile"
import { contactSchema, subjects, type ContactData } from "../contact-schema"
import { IndiaMap, LocalTime } from "./india-map"
import { address, gmail, SocialLinks } from "./social-links"

const field = "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 font-normal outline-none focus:border-primary"
const labels = { name: "Name", email: "Email", subject: "Subject", message: "Message" } as const

export default function Contact({direct}: {direct: boolean}) {
  const [copied, setCopied] = useState(false)
  const [token, setToken] = useState("")
  const [fallback, setFallback] = useState(false)
  const widget = useRef<TurnstileInstance>(null)
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactData>({
    resolver: zodResolver(contactSchema),
  })
  const useGmail = !direct || fallback

  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Select the email address to copy it manually.")
    }
  }

  async function send(data: ContactData) {
    if (useGmail) {
      const body = "Name: " + data.name + "\nEmail: " + data.email + "\n\n" + data.message
      window.open(gmail + "&" + new URLSearchParams({ su: data.subject, body }), "_blank", "noopener,noreferrer")
      return
    }
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, token }),
      })
      if (!response.ok) throw new Error()
      reset()
      toast.success("Message sent. Thanks for reaching out!")
    } catch {
      toast.error("Couldn’t confirm delivery. Your message is still here.")
      setFallback(true)
    } finally {
      setToken("")
      widget.current?.reset()
    }
  }

  return (
    <section id="contact" className="bg-background py-20">
      <Toaster position="bottom-center" theme="system" />
      <div className="portfolio-shell">
        <h2 className="mb-10 text-4xl font-bold"><span className="mr-2 text-primary">06.</span> Contact</h2>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-4 flex items-center gap-2 text-sm text-primary"><span className="size-2 rounded-full bg-primary" /> Available for opportunities</p>
            <h3 className="max-w-lg text-4xl font-bold tracking-tight sm:text-5xl">Let’s build something <span className="text-primary">together.</span></h3>
            <p className="my-5 max-w-xl leading-relaxed text-muted-foreground">I’m currently looking for software engineering internships and full-time opportunities for 2027. Whether you have an opportunity, a project idea, or simply want to talk about technology, I’d love to hear from you.</p>
            <div className="flex items-center gap-2">
              <a href={gmail} target="_blank" rel="noopener noreferrer" className="break-all font-medium hover:text-primary">{address}</a>
              <button onClick={copy} aria-label={copied ? "Copied" : "Copy email"} className="cursor-pointer rounded-lg p-2 text-primary hover:bg-primary/10">
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>
            <div className="my-5 flex flex-wrap items-center gap-4">
              <div className="space-y-2"><p className="flex items-center gap-2"><MapPin size={17} className="text-primary" />Mumbai, India</p><LocalTime /></div>
              <div className="min-w-24 max-w-32 flex-1"><IndiaMap /></div>
            </div>
            <div className="flex gap-3"><SocialLinks /></div>
          </div>
          <form noValidate onSubmit={handleSubmit(send)} className="surface-card grid min-w-0 gap-5 p-5 sm:p-8">
            {(Object.keys(labels) as (keyof ContactData)[]).map(key => (
              <label key={key} className="min-w-0 text-sm font-medium">
                {labels[key]}
                {key === "subject" ? (
                  <select {...register(key)} className={field} defaultValue="">
                    <option value="" disabled>Choose a subject</option>
                    {subjects.map(subject => <option key={subject}>{subject}</option>)}
                  </select>
                ) : key === "message" ? (
                  <textarea {...register(key)} className={field} rows={5} maxLength={2000} placeholder="Tell me about your idea or opportunity…" />
                ) : (
                  <input {...register(key)} className={field} type={key === "email" ? "email" : "text"} autoComplete={key} maxLength={key === "email" ? 254 : 100} />
                )}
                {errors[key] && <span role="alert" className="mt-1 block text-xs text-destructive">{errors[key].message}</span>}
              </label>
            ))}
            {!useGmail && <Turnstile ref={widget} siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
              options={{size: "flexible"}} onSuccess={setToken} onExpire={() => setToken("")} onError={() => setFallback(true)} />}
            <button disabled={isSubmitting || (!useGmail && !token)} className="button-primary flex cursor-pointer items-center justify-center gap-2 py-3 font-medium disabled:opacity-60">
              {isSubmitting ? <LoaderCircle className="animate-spin" size={17} /> : <Send size={17} />}
              {useGmail ? "Open Gmail draft" : isSubmitting ? "Sending…" : "Send Message"}
            </button>
            {useGmail && <p className="text-center text-xs text-muted-foreground">Review and send your message in Gmail.</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
