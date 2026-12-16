"use client"
import { GraduationCap } from "lucide-react"
import { FadeIn } from "./ui/fade-in"

export default function Education() {
    const education = [
        {
            degree: "Bachelor of Engineering in Data Engineering",
            institution: "University of Mumbai",
            period: "2023 - 2027",
            description: "Specialized in Data Science and Machine Learning. Relevant coursework includes Statistics, Machine Learning, Database Management, Data Structures, and Algorithms.",
            tags: ["CGPA: 6.5/10", "Data Science Specialization"],
        },
        {
            degree: "Higher Secondary Certificate (HSC)",
            institution: "S.I.E.S College of Science and Arts",
            period: "2021 - 2023",
            description: "Major in Science with focus on Mathematics and Computer Science.",
            tags: [""],
        },
    ]

    return (
        <section id="education" className="min-h-screen w-full bg-background py-20 text-foreground">
            <div className="portfolio-shell">
                <FadeIn>
                    <h2 className="mb-16 text-4xl font-bold">
                        <span className="mr-2 text-primary">05.</span>
                        Education
                    </h2>
                </FadeIn>

                <div className="relative mx-auto max-w-4xl space-y-8">
                    {/* Vertical Line */}
                    <div className="absolute left-[27px] top-0 h-full w-0.5 timeline-glow md:left-8" />

                    {education.map((item, index) => (
                        <FadeIn key={index} delay={index * 200}>
                            <div className="relative pl-20 md:pl-24">
                                {/* Icon Bubble */}
                                <div className="absolute left-2 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-primary to-highlight shadow-lg shadow-primary/30 md:left-2">
                                    <GraduationCap className="text-primary-foreground" size={24} />
                                </div>

                                {/* Card */}
                                <div className="surface-card p-6 shadow-xl transition-all hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 md:p-8">
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                        <div>
                                            <h3 className="text-xl font-bold text-foreground md:text-2xl">
                                                {item.degree}
                                            </h3>
                                            <p className="mt-1 text-lg font-medium text-primary">
                                                {item.institution}
                                            </p>
                                        </div>
                                        <span className="inline-flex w-fit items-center rounded-full bg-gradient-to-r from-primary to-highlight px-4 py-1.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20">
                                            {item.period}
                                        </span>
                                    </div>

                                    <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
                                        {item.description}
                                    </p>

                                    <div className="mt-6 flex flex-wrap gap-3">
                                        {item.tags.map((tag, i) => (
                                            <span
                                                key={i}
                                                className="rounded-full border border-border bg-secondary px-4 py-1.5 text-sm font-medium text-muted-foreground"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    )
}
