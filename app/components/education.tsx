"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import { motion, useReducedMotion, useScroll } from "motion/react"
import { useRef } from "react"

const courses = ["Data Structures", "DBMS", "Operating Systems", "Computer Networks", "Machine Learning", "Deep Learning", "Big Data Analytics"]
const milestones = [
  { logo: "/universal.png", degree: "Bachelor of Engineering in Data Engineering", school: "Universal College of Engineering", detail: "University of Mumbai · Mumbai, India", years: "2023–2027", current: true },
  { logo: "/sies.png", degree: "Higher Secondary Certificate", school: "S.I.E.S. College of Science and Arts", detail: "Science", years: "2021–2023", current: false },
]

export default function Education() {
  const timeline = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 85%", "end 65%"] })
  return (
    <section id="education" className="bg-background py-20">
      <div className="portfolio-shell">
        <h2 className="mb-10 text-4xl font-bold"><span className="mr-2 text-primary">05.</span> Education</h2>
        <ol ref={timeline} className="relative mx-auto max-w-4xl space-y-6">
          {milestones.map(({logo, degree, school, detail, years, current}) => (
            <li key={school} className="relative pl-7 sm:pl-11">
              {current && <div className="absolute top-11 left-2 h-[calc(100%+1.5rem)] w-px bg-primary/20">
                <motion.div className="h-full origin-top bg-primary shadow-[0_0_10px_var(--primary)]" style={{scaleY: reduced ? 1 : scrollYProgress}} />
              </div>}
              <span className="absolute top-10 left-1 size-2.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]">
                {current && <span className="absolute inset-0 rounded-full bg-primary motion-safe:animate-ping" />}
              </span>
              <article className="surface-card p-5 transition-colors hover:border-primary/50 sm:p-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Image src={logo} width={48} height={48} alt="" unoptimized className="size-12 rounded-full bg-white object-contain p-1" />
                  <div className="order-last w-full sm:order-none sm:w-auto sm:flex-1">
                    <h3 className="text-xl font-semibold">{degree}</h3>
                    <p className="mt-1 text-primary">{school}</p>
                    <p className="text-sm text-muted-foreground">{detail}</p>
                  </div>
                  <div className="ml-auto text-right font-mono text-sm">{years}
                    {current && <div className="mt-1 text-xs text-primary">Final Year</div>}
                  </div>
                </div>
                {current && <details className="group mt-5 border-t border-border pt-4 text-sm">
                  <summary className="flex cursor-pointer items-center justify-between font-medium hover:text-primary">
                    Coursework &amp; research <ChevronDown size={17} className="transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="my-4 flex flex-wrap gap-2">{courses.map(course => <li key={course} className="rounded-md bg-primary/10 px-2 py-1 text-xs text-primary">{course}</li>)}</ul>
                  <h4 className="font-semibold">Final-year research</h4>
                  <p className="my-2 text-muted-foreground">MRI-Based Brain Tumor Detection and Multi-Class Classification using U-Net, GLCM, PCA and Machine Learning.</p>
                  <Link href="/projects/brain-tumor" className="inline-flex items-center gap-1 text-primary hover:underline">View Research Project <ArrowUpRight size={16} /></Link>
                </details>}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
