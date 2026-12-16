"use client"
import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"

export default function Footer() {
    return (
        <footer className="border-t border-border bg-muted py-8 text-center text-muted-foreground">
            <div className="portfolio-shell flex flex-col items-center justify-between gap-4 md:flex-row">

                <p className="text-lg font-medium hover:text-primary transition-colors duration-300 cursor-default">
                    © {new Date().getFullYear()} Harsh Wadari. All rights reserved.
                </p>

                <div className="flex gap-6">
                    <Link href="https://github.com/harshwadari" target="_blank" rel="noopener noreferrer" className="group text-muted-foreground hover:text-foreground transition-colors duration-300">
                        <div className="bg-card p-3 rounded-full shadow-md group-hover:shadow-lg transform transition-all duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:scale-125 group-hover:-translate-y-2">
                            <Github size={32} className="text-primary" />
                        </div>
                    </Link>
                    <Link href="https://www.linkedin.com/in/harsh-wadari/" target="_blank" rel="noopener noreferrer" className="group text-muted-foreground hover:text-foreground transition-colors duration-300">
                        <div className="bg-card p-3 rounded-full shadow-md group-hover:shadow-lg transform transition-all duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:scale-125 group-hover:-translate-y-2">
                            <Linkedin size={32} className="text-primary" />
                        </div>
                    </Link>
                    <a
                        href="mailto:harshwadari@gmail.com"
                        className="group text-muted-foreground hover:text-foreground transition-colors duration-300"
                    >
                        <div className="bg-card p-3 rounded-full shadow-md group-hover:shadow-lg transform transition-all duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:scale-125 group-hover:-translate-y-2">
                            <Mail size={32} className="text-primary" />
                        </div>
                    </a>
                </div>
            </div>
        </footer>
    )
}
