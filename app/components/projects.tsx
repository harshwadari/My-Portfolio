"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ExternalLink, FileText, Github } from "lucide-react"
import { FadeIn } from "./ui/fade-in"

type ArtKind = "neural" | "mri" | "film" | "leaf" | "chart"

type Project = {
    id: string
    art: ArtKind
    title: string
    description: string
    tags: string[]
    links: {
        /** Internal route to the full project description page. Leave "" until the page exists. */
        details: string
        demo: string
        github: string
    }
}

const projects: Project[] = [
    {
        id: "prepwise-ai",
        art: "neural",
        title: "PrepWise AI",
        description:
            "An AI-powered interview preparation platform that analyzes resumes and job descriptions to generate personalized interview reports, skill-gap insights, interview questions, and structured preparation roadmaps. Built with a modern full-stack architecture and integrated Google Gemini AI for intelligent career guidance.",
        tags: [
            "React",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Google Gemini AI",
            "JWT",
            "Google OAuth",
            "Tailwind CSS",
        ],
        links: {
            details: "",
            demo: "https://ai-resume-analyzer-gray-ten.vercel.app/",
            github: "https://github.com/harshwadari/AI_Resume_Analyzer",
        },
    },
    {
        id: "brain-tumor-mri",
        art: "mri",
        title: "Brain Tumor MRI Segmentation & Classification",
        description:
            "Developed an end-to-end MRI analysis pipeline that combines U-Net-based tumor segmentation with GLCM texture feature extraction, PCA dimensionality reduction, and SVM/KNN classification for Glioma, Meningioma, and Pituitary tumors. Built a full-stack application using FastAPI and Streamlit, featuring automated preprocessing, tumor ROI visualization, segmentation results, and classification probabilities.",
        tags: [
            "Python",
            "Deep Learning",
            "Machine Learning",
            "U-Net",
            "GLCM",
            "PCA",
            "SVM",
            "KNN",
            "FastAPI",
            "Streamlit",
            "OpenCV",
            "Scikit-Learn",
        ],
        links: {
            details: "/projects/brain-tumor",
            demo: "https://pureness-resonate-herald.streamlit.app/",
            github: "https://github.com/harshwadari/brain-mri-tumor-segmentation-classification",
        },
    },
    {
        id: "movie-recommendation",
        art: "film",
        title: "Movie Recommendation System",
        description:
            "Built an end-to-end content-based Movie Recommendation System using NLP, TF-IDF Vectorization, and Cosine Similarity. Developed a FastAPI backend for recommendation serving and a Streamlit frontend for an interactive user experience. Integrated the TMDB API to fetch real-time movie posters, metadata, and details, and deployed the application using Render and Streamlit Cloud.",
        tags: [
            "Python",
            "Machine Learning",
            "NLP",
            "TF-IDF",
            "Cosine Similarity",
            "FastAPI",
            "Streamlit",
            "TMDB API",
            "Pandas",
            "Scikit-Learn",
        ],
        links: {
            details: "",
            demo: "https://movierecommendationsystem-itzydga79ssnnqb2uczlou.streamlit.app/",
            github: "https://github.com/harshwadari/Movie_Recommendation_System",
        },
    },
    {
        id: "plant-disease-classifier",
        art: "leaf",
        title: "Plant Disease Classifier",
        description:
            "Built an end-to-end plant disease detection system for 6 tomato leaf classes using OpenCV, Scikit-learn, FastAPI, and Streamlit. Developed a computer vision pipeline with image segmentation, feature extraction, and machine learning models, achieving over 90% classification accuracy.",
        tags: [
            "Python",
            "OpenCV",
            "Scikit-learn",
            "FastAPI",
            "Streamlit",
            "Machine Learning",
        ],
        links: {
            details: "",
            demo: "#",
            github: "https://github.com/harshwadari/Plant-Disease-Classifier",
        },
    },
    {
        id: "personal-finance-tracker",
        art: "chart",
        title: "Personal Finance Tracker",
        description:
            "Developed a full-stack personal finance management platform that enables users to track budgets, income, and expenses through an interactive dashboard. Integrated AI-powered financial summaries, secure Clerk authentication, and real-time data visualization using charts and analytics to help users make informed financial decisions.",
        tags: [
            "React.js",
            "Node.js",
            "PostgreSQL",
            "Drizzle ORM",
            "Clerk",
            "Tailwind CSS",
            "JavaScript",
        ],
        links: {
            details: "",
            demo: "#",
            github: "https://github.com/harshwadari/Personal-Finance-Tracker",
        },
    },
]

/* -------------------------------------------------------------------------- */
/*  3D tilt hook                                                               */
/*  Writes CSS variables straight to the element (no React re-renders).        */
/*  Only active for mouse/pen on hover-capable devices, and never when the     */
/*  user prefers reduced motion.                                               */
/* -------------------------------------------------------------------------- */

function useTilt<T extends HTMLElement>(maxDeg = 6) {
    const ref = useRef<T>(null)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const canHover = window.matchMedia("(hover: hover) and (pointer: fine)")
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
        let frame = 0

        const reset = () => {
            cancelAnimationFrame(frame)
            el.style.transitionDuration = "600ms"
            el.style.transitionTimingFunction = "cubic-bezier(0.22, 1, 0.36, 1)"
            el.style.setProperty("--rx", "0deg")
            el.style.setProperty("--ry", "0deg")
            el.style.setProperty("--px", "0")
            el.style.setProperty("--py", "0")
            el.style.setProperty("--mx", "50%")
            el.style.setProperty("--my", "50%")
        }

        const onMove = (e: PointerEvent) => {
            if (e.pointerType === "touch" || !canHover.matches || reduceMotion.matches) return
            const { clientX, clientY } = e
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(() => {
                const rect = el.getBoundingClientRect()
                const x = (clientX - rect.left) / rect.width
                const y = (clientY - rect.top) / rect.height
                el.style.transitionDuration = "100ms"
                el.style.transitionTimingFunction = "ease-out"
                el.style.setProperty("--rx", `${(-(y - 0.5) * 2 * maxDeg).toFixed(2)}deg`)
                el.style.setProperty("--ry", `${((x - 0.5) * 2 * maxDeg).toFixed(2)}deg`)
                el.style.setProperty("--px", ((x - 0.5) * 2).toFixed(3))
                el.style.setProperty("--py", ((y - 0.5) * 2).toFixed(3))
                el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`)
                el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`)
            })
        }

        el.addEventListener("pointermove", onMove)
        el.addEventListener("pointerleave", reset)
        return () => {
            cancelAnimationFrame(frame)
            el.removeEventListener("pointermove", onMove)
            el.removeEventListener("pointerleave", reset)
        }
    }, [maxDeg])

    return ref
}

/* -------------------------------------------------------------------------- */
/*  Decorative per-project artwork (lightweight inline SVG, no screenshots)    */
/* -------------------------------------------------------------------------- */

const NEURAL_LAYERS = [
    { x: 30, ys: [30, 70, 110] },
    { x: 90, ys: [20, 53, 87, 120] },
    { x: 150, ys: [45, 95] },
]

function ProjectArt({ kind, className }: { kind: ArtKind; className?: string }) {
    const common = {
        viewBox: "0 0 200 140",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.5,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        className,
        "aria-hidden": true,
        focusable: false,
    }

    switch (kind) {
        case "neural": {
            const edges = NEURAL_LAYERS.slice(0, -1).flatMap((layer, li) =>
                layer.ys.flatMap((y1) =>
                    NEURAL_LAYERS[li + 1].ys.map((y2) => ({
                        key: `${li}-${y1}-${y2}`,
                        x1: layer.x,
                        y1,
                        x2: NEURAL_LAYERS[li + 1].x,
                        y2,
                    }))
                )
            )
            return (
                <svg {...common}>
                    {edges.map((e) => (
                        <line key={e.key} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} strokeOpacity={0.3} />
                    ))}
                    {NEURAL_LAYERS.flatMap((layer) =>
                        layer.ys.map((y) => (
                            <circle
                                key={`${layer.x}-${y}`}
                                cx={layer.x}
                                cy={y}
                                r={5.5}
                                fill="currentColor"
                                fillOpacity={0.25}
                            />
                        ))
                    )}
                </svg>
            )
        }

        case "mri":
            return (
                <svg {...common}>
                    <ellipse cx="100" cy="70" rx="62" ry="54" strokeOpacity={0.5} />
                    <ellipse cx="100" cy="70" rx="48" ry="40" strokeOpacity={0.25} />
                    <path d="M100 22V118" strokeOpacity={0.3} strokeDasharray="3 4" />
                    <path
                        d="M118 52c8-6 20-2 22 8s-4 18-14 18-18-6-16-16z"
                        fill="currentColor"
                        fillOpacity={0.3}
                    />
                    <path
                        d="M114 47c11-8 28-3 31 10s-6 26-19 26-24-9-21-21z"
                        strokeDasharray="3 3"
                        strokeOpacity={0.8}
                    />
                    <path d="M108 40v-8h8M152 40v-8h-8M108 90v8h8M152 90v8h-8" strokeOpacity={0.6} />
                </svg>
            )

        case "film":
            return (
                <svg {...common}>
                    <rect x="20" y="30" width="160" height="80" rx="6" strokeOpacity={0.5} />
                    {Array.from({ length: 8 }, (_, i) => (
                        <g key={i}>
                            <rect x={28 + i * 19} y="36" width="8" height="6" rx="1.5" strokeOpacity={0.4} />
                            <rect x={28 + i * 19} y="98" width="8" height="6" rx="1.5" strokeOpacity={0.4} />
                        </g>
                    ))}
                    <rect x="30" y="50" width="40" height="40" rx="3" strokeOpacity={0.6} />
                    <rect x="80" y="50" width="40" height="40" rx="3" fill="currentColor" fillOpacity={0.2} />
                    <rect x="130" y="50" width="40" height="40" rx="3" strokeOpacity={0.6} />
                    <path d="M94 60v20l16-10z" fill="currentColor" fillOpacity={0.6} />
                    <path d="M50 30Q100 0 150 30" strokeDasharray="3 4" strokeOpacity={0.7} />
                    <circle cx="50" cy="30" r="3" fill="currentColor" />
                    <circle cx="150" cy="30" r="3" fill="currentColor" />
                </svg>
            )

        case "leaf":
            return (
                <svg {...common}>
                    <path
                        d="M100 22C150 44 166 92 100 122 34 92 50 44 100 22Z"
                        fill="currentColor"
                        fillOpacity={0.12}
                    />
                    <path d="M100 22V132" strokeOpacity={0.7} />
                    <path
                        d="M100 50L78 64M100 50L122 64M100 76L74 92M100 76L126 92M100 100L84 110M100 100L116 110"
                        strokeOpacity={0.45}
                    />
                    <circle cx="118" cy="72" r="5" fill="currentColor" fillOpacity={0.35} />
                    <circle cx="82" cy="58" r="3.5" fill="currentColor" fillOpacity={0.35} />
                    <path
                        d="M38 32V12h20M142 12h20v20M162 112v20h-20M58 132H38v-20"
                        strokeOpacity={0.7}
                    />
                </svg>
            )

        case "chart":
            return (
                <svg {...common}>
                    <path d="M20 120H180" strokeOpacity={0.5} />
                    {[
                        { x: 30, h: 30 },
                        { x: 58, h: 48 },
                        { x: 86, h: 38 },
                        { x: 114, h: 66 },
                        { x: 142, h: 52 },
                    ].map((bar) => (
                        <rect
                            key={bar.x}
                            x={bar.x}
                            y={120 - bar.h}
                            width="18"
                            height={bar.h}
                            rx="2"
                            fill="currentColor"
                            fillOpacity={0.18}
                            strokeOpacity={0.45}
                        />
                    ))}
                    <polyline points="39,70 67,52 95,62 123,34 151,48" strokeOpacity={0.9} />
                    {[
                        [39, 70],
                        [67, 52],
                        [95, 62],
                        [123, 34],
                        [151, 48],
                    ].map(([cx, cy]) => (
                        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill="currentColor" />
                    ))}
                </svg>
            )
    }
}

/* -------------------------------------------------------------------------- */
/*  Project card                                                               */
/* -------------------------------------------------------------------------- */

const parallax = (n: number) =>
    `translate3d(calc(var(--px, 0) * ${n}px), calc(var(--py, 0) * ${n}px), 0)`

const iconButton =
    "inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"

const disabledIconButton =
    "inline-flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg text-slate-400 opacity-50 dark:text-slate-500"

function ProjectCard({ project, index }: { project: Project; index: number }) {
    const cardRef = useTilt<HTMLElement>(6)
    const titleId = `project-${project.id}-title`
    const hasDetails = project.links.details.trim() !== ""
    const hasDemo = project.links.demo.trim() !== "" && project.links.demo.trim() !== "#"

    return (
        <div className="h-full" style={{ perspective: "1200px" }}>
            <article
                ref={cardRef}
                aria-labelledby={titleId}
                className="group relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white transition-[transform,border-color,box-shadow] duration-300 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/10 focus-within:border-indigo-500/50 dark:border-slate-800 dark:bg-[#11162a]"
                style={{
                    transformStyle: "preserve-3d",
                    transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
                }}
            >
                {/* Artwork banner (clipped, parallax layers) */}
                <div
                    aria-hidden="true"
                    className="relative h-36 overflow-hidden rounded-t-[15px] border-b border-slate-200/80 bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/10 dark:border-slate-800"
                >
                    <div
                        className="absolute -inset-4 text-slate-400/40 transition-transform duration-200 ease-out motion-reduce:transition-none dark:text-slate-600/40"
                        style={{
                            backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
                            backgroundSize: "18px 18px",
                            WebkitMaskImage: "radial-gradient(ellipse at 70% 50%, black 10%, transparent 75%)",
                            maskImage: "radial-gradient(ellipse at 70% 50%, black 10%, transparent 75%)",
                            transform: parallax(-4),
                        }}
                    />
                    <div
                        className="absolute -left-8 top-6 h-28 w-28 rounded-full bg-purple-500/15 blur-2xl transition-transform duration-200 ease-out motion-reduce:transition-none"
                        style={{ transform: parallax(8) }}
                    />
                    <div
                        className="absolute inset-y-0 right-0 flex w-3/5 items-center justify-center text-indigo-500 transition-transform duration-200 ease-out motion-reduce:transition-none dark:text-indigo-400"
                        style={{ transform: parallax(-14) }}
                    >
                        <ProjectArt
                            kind={project.art}
                            className="h-28 w-auto opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                        />
                    </div>
                </div>

                {/* Cursor-following light */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                        transform: "translateZ(1px)",
                        background:
                            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(99,102,241,0.16), rgba(168,85,247,0.06) 40%, transparent 70%)",
                    }}
                />

                {/* Floating index badge */}
                <span
                    aria-hidden="true"
                    className="absolute left-5 top-5 rounded-full border border-indigo-500/20 bg-white/90 px-3 py-1 font-mono text-xs font-medium text-indigo-600 dark:bg-[#0b0f1a]/80 dark:text-indigo-300"
                    style={{ transform: "translateZ(44px)" }}
                >
                    {String(index + 1).padStart(2, "0")}
                </span>

                {/* Content */}
                <div
                    className="relative flex flex-1 flex-col p-6 sm:p-8"
                    style={{ transform: "translateZ(20px)" }}
                >
                    <div className="mb-4 flex items-start justify-between gap-4">
                        <h3
                            id={titleId}
                            className="text-2xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-500 dark:text-white dark:group-hover:text-indigo-400"
                        >
                            {project.title}
                        </h3>
                        <div className="-mr-2 -mt-1 flex shrink-0 gap-1">
                            {/* Project details (FileText) — left of GitHub */}
                            {hasDetails ? (
                                <Link
                                    href={project.links.details}
                                    aria-label={`${project.title} project details`}
                                    title="Project details"
                                    className={iconButton}
                                >
                                    <FileText size={20} />
                                </Link>
                            ) : (
                                <button
                                    type="button"
                                    disabled
                                    aria-label={`${project.title} project details coming soon`}
                                    title="Project details coming soon"
                                    className={disabledIconButton}
                                >
                                    <FileText size={20} />
                                </button>
                            )}

                            <Link
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} on GitHub`}
                                className={iconButton}
                            >
                                <Github size={20} />
                            </Link>

                            {hasDemo ? (
                                <Link
                                    href={project.links.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${project.title} live demo`}
                                    className={iconButton}
                                >
                                    <ExternalLink size={20} />
                                </Link>
                            ) : (
                                <button
                                    type="button"
                                    disabled
                                    aria-label={`${project.title} live demo unavailable`}
                                    title="Live demo unavailable"
                                    className={disabledIconButton}
                                >
                                    <ExternalLink size={20} />
                                </button>
                            )}
                        </div>
                    </div>

                    <p className="mb-6 text-base leading-relaxed text-slate-600 dark:text-slate-400 md:text-lg">
                        {project.description}
                    </p>

                    <ul className="mt-auto flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                        {project.tags.map((tag) => (
                            <li
                                key={tag}
                                className="rounded-full border border-slate-200/70 bg-slate-100 px-3 py-1 text-sm font-medium text-indigo-600 transition-colors hover:border-indigo-500/40 dark:border-slate-700/50 dark:bg-slate-800/50 dark:text-indigo-300"
                            >
                                {tag}
                            </li>
                        ))}
                    </ul>
                </div>
            </article>
        </div>
    )
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                    */
/* -------------------------------------------------------------------------- */

export default function Projects() {
    const isOddCount = projects.length % 2 === 1

    return (
        <section
            id="projects"
            className="relative min-h-screen w-full overflow-hidden bg-white px-6 py-20 text-slate-900 dark:bg-[#0b0f1a] dark:text-slate-100"
        >
            {/* Ambient background accents */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl">
                <FadeIn>
                    <div className="mb-16">
                        <h2 className="flex items-center gap-4 text-4xl font-bold">
                            <span className="text-indigo-500">05.</span>
                            <span>Projects</span>
                            <span
                                aria-hidden="true"
                                className="hidden h-px flex-1 bg-gradient-to-r from-indigo-500/40 to-transparent sm:block"
                            />
                        </h2>
                        <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
                            End-to-end projects spanning machine learning, computer vision, and full-stack development.
                        </p>
                    </div>
                </FadeIn>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {projects.map((project, index) => {
                        const isLastOdd = isOddCount && index === projects.length - 1
                        return (
                            <div
                                key={project.id}
                                className={`h-full [&>*]:h-full ${isLastOdd ? "md:col-span-2" : ""}`}
                            >
                                <FadeIn delay={index * 150}>
                                    <ProjectCard project={project} index={index} />
                                </FadeIn>
                            </div>
                        )
                    })}
                </div>

                <FadeIn delay={400}>
                    <div className="mt-12 text-center">
                        <Link
                            href="https://github.com/harshwadari"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-md font-medium text-indigo-500 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                        >
                            View Github Profile <ExternalLink size={16} />
                        </Link>
                    </div>
                </FadeIn>
            </div>
        </section>
    )
}