"use client"

import Link from "next/link"
import { Mail, MapPin, Github, Linkedin, Send } from "lucide-react"
import { FadeIn } from "./ui/fade-in"

export default function Contact() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const form = e.currentTarget

        const name = (form.elements.namedItem("name") as HTMLInputElement).value
        const email = (form.elements.namedItem("email") as HTMLInputElement).value
        const subject = (form.elements.namedItem("subject") as HTMLInputElement).value
        const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value

        const body = `
Name: ${name}

Email: ${email}

Message:
${message}
        `

        window.location.href = `mailto:harshwadari@gmail.com?subject=${encodeURIComponent(
            subject
        )}&body=${encodeURIComponent(body)}`
    }

    return (
        <section
            id="contact"
            className="min-h-screen w-full bg-background py-20 text-foreground"
        >
            <div className="portfolio-shell">
                <FadeIn>
                    <h2 className="mb-16 text-4xl font-bold">
                        <span className="mr-2 text-primary">06.</span>
                        Contact
                    </h2>
                </FadeIn>

                <div className="grid gap-12 text-lg lg:grid-cols-2">
                    {/* Left Column */}
                    <FadeIn delay={200}>
                        <div className="flex flex-col justify-between">
                            <div>
                                <h3 className="mb-6 text-3xl font-bold text-foreground">
                                    Let's Connect
                                </h3>

                                <p className="mb-8 max-w-md text-muted-foreground">
                                    I'm currently looking for internship and software
                                    engineering opportunities. Whether you have a
                                    question, project idea, or just want to connect,
                                    feel free to reach out.
                                </p>

                                <div className="space-y-6">
                                    <a
                                        href="mailto:harshwadari@gmail.com"
                                        className="flex items-center gap-4 text-muted-foreground transition-colors hover:text-primary"
                                    >
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card shadow-sm">
                                            <Mail size={20} />
                                        </div>

                                        <span>harshwadari@gmail.com</span>
                                    </a>

                                    <div className="flex items-center gap-4 text-muted-foreground">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card shadow-sm">
                                            <MapPin size={20} />
                                        </div>

                                        <span>Mumbai, India</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12">
                                <h4 className="mb-4 text-lg font-semibold text-foreground">
                                    Connect With Me
                                </h4>

                                <div className="flex gap-4">
                                    <Link
                                        href="https://github.com/harshwadari"
                                        target="_blank"
                                        className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
                                    >
                                        <Github size={20} />
                                    </Link>

                                    <Link
                                        href="https://www.linkedin.com/in/harsh-wadari/"
                                        target="_blank"
                                        className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
                                    >
                                        <Linkedin size={20} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Right Column */}
                    <FadeIn delay={400}>
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6 surface-card p-8 shadow-xl"
                        >
                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="space-y-2">
                                    <label
                                        htmlFor="name"
                                        className="text-sm font-medium text-muted-foreground"
                                    >
                                        Name
                                    </label>

                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        required
                                        placeholder="John Doe"
                                        className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label
                                        htmlFor="email"
                                        className="text-sm font-medium text-muted-foreground"
                                    >
                                        Email
                                    </label>

                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        placeholder="john@example.com"
                                        className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label
                                    htmlFor="subject"
                                    className="text-sm font-medium text-muted-foreground"
                                >
                                    Subject
                                </label>

                                <input
                                    id="subject"
                                    name="subject"
                                    type="text"
                                    required
                                    placeholder="Project Inquiry"
                                    className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                />
                            </div>

                            <div className="space-y-2">
                                <label
                                    htmlFor="message"
                                    className="text-sm font-medium text-muted-foreground"
                                >
                                    Message
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    required
                                    placeholder="Your message here..."
                                    className="w-full resize-none rounded-lg border border-border bg-muted px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                />
                            </div>

                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-2 button-primary px-8 py-4 font-bold"
                            >
                                <Send size={18} />
                                Send Message
                            </button>
                        </form>
                    </FadeIn>
                </div>
            </div>
        </section>
    )
}