export type Project = {
  id: string
  title: string
  description: string
  thumbnail: string
  alt: string
  tags: string[]
  github: "" | `https://${string}`
  demo: "" | `https://${string}`
  details?: `/projects/${string}`
  featured?: boolean
  status?: string
}

// Display order follows this list. Leave unavailable links empty.
export const projects: Project[] = [
  {
    id: "prepwise-ai",
    title: "PrepWise AI",
    description: "Compares your résumé with a job description to identify skill gaps, generate interview questions, and build a personalized study plan.",
    thumbnail: "/projects/prepwise-ai.svg",
    alt: "A résumé and a checklist connected by an AI processor.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Google Gemini AI", "JWT", "Google OAuth", "Tailwind CSS"],
    github: "https://github.com/harshwadari/AI_Resume_Analyzer",
    demo: "https://ai-resume-analyzer-gray-ten.vercel.app/",
    featured: true,
  },
  {
    id: "brain-tumor-mri",
    title: "Brain Tumor MRI Segmentation & Classification",
    description: "Segments brain tumors in MRI scans with U-Net, then uses texture features to classify glioma, meningioma, and pituitary tumors.",
    thumbnail: "/projects/brain-tumor-mri.svg",
    alt: "Illustrated brain scan with a highlighted region and a segmentation outline.",
    tags: ["Python", "Deep Learning", "Machine Learning", "U-Net", "GLCM", "PCA", "SVM", "KNN", "FastAPI", "Streamlit", "OpenCV", "Scikit-Learn"],
    github: "https://github.com/harshwadari/brain-mri-tumor-segmentation-classification",
    demo: "https://pureness-resonate-herald.streamlit.app/",
    details: "/projects/brain-tumor",
  },
  {
    id: "movie-recommendation",
    title: "Movie Recommendation System",
    description: "Finds similar movies by comparing plot descriptions with TF-IDF and cosine similarity. The results include posters and details from TMDB.",
    thumbnail: "/projects/movie-recommendation.svg",
    alt: "Film frames with a play symbol and related scenes.",
    tags: ["Python", "Machine Learning", "NLP", "TF-IDF", "Cosine Similarity", "FastAPI", "Streamlit", "TMDB API", "Pandas", "Scikit-Learn"],
    github: "https://github.com/harshwadari/Movie_Recommendation_System",
    demo: "https://movierecommendationsystem-itzydga79ssnnqb2uczlou.streamlit.app/",
  },
  {
    id: "plant-disease-classifier",
    title: "Plant Disease Classifier",
    description: "Classifies tomato leaves into six categories using image segmentation and machine learning. The model achieved over 90% accuracy.",
    thumbnail: "/projects/plant-disease-classifier.svg",
    alt: "A tomato leaf with marked spots inside a computer vision scan.",
    tags: ["Python", "OpenCV", "Scikit-learn", "FastAPI", "Streamlit", "Machine Learning"],
    github: "https://github.com/harshwadari/Plant-Disease-Classifier",
    demo: "",
  },
  {
    id: "personal-finance-tracker",
    title: "Personal Finance Tracker",
    description: "Tracks income, expenses, and budgets in an interactive dashboard with live charts and AI-generated spending summaries.",
    thumbnail: "/projects/personal-finance-tracker.svg",
    alt: "A dashboard chart showing spending trends and a budget breakdown.",
    tags: ["React.js", "Node.js", "PostgreSQL", "Drizzle ORM", "Clerk", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/harshwadari/Personal-Finance-Tracker",
    demo: "",
  },
]
