"use client"

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import Link from "next/link"
import {
    Activity,
    AlertTriangle,
    ArrowLeft,
    BarChart3,
    Boxes,
    Brain,
    CheckCircle2,
    Cpu,
    Database,
    ExternalLink,
    FolderTree,
    Gauge,
    Github,
    Layers,
    Microscope,
    Rocket,
    ScanLine,
    Scale,
    Server,
    Sparkles,
    Terminal,
    Workflow,
    type LucideIcon,
} from "lucide-react"
import { FadeIn } from "./ui/fade-in"

/* -------------------------------------------------------------------------- */
/*  Content (taken from the project README)                                    */
/* -------------------------------------------------------------------------- */

const LINKS = {
    github: "https://github.com/harshwadari/brain-mri-tumor-segmentation-classification",
    demo: "https://pureness-resonate-herald.streamlit.app/",
    back: "/#projects",
}

const HERO_TAGS = [
    "Python",
    "TensorFlow / Keras",
    "U-Net",
    "GLCM",
    "PCA",
    "SVM",
    "KNN",
    "FastAPI",
    "Streamlit",
    "OpenCV",
    "Scikit-Learn",
]

const STATS = [
    { value: "85.69%", label: "U-Net Dice", sub: "Test set segmentation" },
    { value: "83.86%", label: "SVM Accuracy", sub: "830 test samples" },
    { value: "96 → 5", label: "GLCM → PCA", sub: "Features to components" },
    { value: "3", label: "Tumor Classes", sub: "Glioma · Meningioma · Pituitary" },
]

const OVERVIEW_STEPS = [
    "Preprocessing the raw MRI image",
    "Segmenting the tumor region using a trained U-Net model",
    "Extracting texture features from the segmented tumor ROI",
    "Classifying the tumor type using dual machine learning classifiers (SVM + KNN)",
]

const FEATURES: { icon: LucideIcon; title: string; text: string }[] = [
    {
        icon: Brain,
        title: "U-Net Deep Learning Segmentation",
        text: "Pixel-wise tumor mask prediction with post-processing (connected component filtering + morphological closing).",
    },
    {
        icon: Microscope,
        title: "GLCM Texture Feature Extraction",
        text: "96 Haralick features across 4 distances, 4 angles, and 6 statistical properties.",
    },
    {
        icon: Layers,
        title: "PCA Dimensionality Reduction",
        text: "Projects 96 features to 5 principal components.",
    },
    {
        icon: Scale,
        title: "Dual-Model Classification",
        text: "Parallel SVM and KNN inference with probability scores.",
    },
    {
        icon: BarChart3,
        title: "Interactive Web Dashboard",
        text: "Streamlit UI with animated pipeline progress, probability bar charts, and 5-stage image visualization.",
    },
    {
        icon: Server,
        title: "FastAPI REST API",
        text: "Production-ready backend with health checks, sample image endpoints, and structured JSON responses.",
    },
    {
        icon: ScanLine,
        title: "End-to-End Pipeline Visualization",
        text: "Displays Original → Preprocessed → Segmentation Mask → Extracted ROI → ROI Overlay for visual verification.",
    },
    {
        icon: Sparkles,
        title: "Sample Image Demo",
        text: "Load test images directly from the dataset for quick demonstration.",
    },
]

const PIPELINE: { title: string; detail: string }[] = [
    { title: "Input MRI", detail: "JPG / PNG upload" },
    { title: "Preprocessing", detail: "Grayscale → Resize → Denoise → Z-Score" },
    { title: "U-Net Segmentation", detail: "Probability map → mask (threshold 0.5)" },
    { title: "Connected Component QC", detail: "Remove artifacts smaller than 50 px" },
    { title: "Morphological Closing", detail: "3×3 elliptical structuring element" },
    { title: "Tumor ROI Extraction", detail: "ROI + overlay generation" },
    { title: "GLCM Feature Extraction", detail: "96 texture features" },
    { title: "StandardScaler + PCA", detail: "96 → 5 components" },
    { title: "Dual Classification", detail: "SVM + KNN inference" },
    { title: "Final Output", detail: "Class + probability (%) + pipeline images (Base64)" },
]

type Row = { label: string; value: string }

const METHODOLOGY: {
    id: string
    label: string
    icon: LucideIcon
    title: string
    file: string
    rows: Row[]
}[] = [
    {
        id: "preprocessing",
        label: "Preprocessing",
        icon: ScanLine,
        title: "Preprocessing",
        file: "BACKEND/preprocessing.py · NOTEBOOKS/preprocessing.ipynb",
        rows: [
            { label: "1 · Grayscale Conversion", value: "cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)" },
            { label: "2 · Resize", value: "256 × 256 using cv2.INTER_AREA interpolation" },
            { label: "3 · Gaussian Denoising", value: "3 × 3 kernel, sigma = 0" },
            {
                label: "4 · Z-Score Normalization",
                value: "Z = (X - μ) / σ, rescaled to [0, 255] via cv2.NORM_MINMAX",
            },
        ],
    },
    {
        id: "unet",
        label: "U-Net",
        icon: Brain,
        title: "U-Net Segmentation",
        file: "NOTEBOOKS/Training_U-Net.ipynb",
        rows: [
            { label: "Architecture", value: "U-Net (encoder-decoder with skip connections)" },
            { label: "Input", value: "256 × 256 × 1 grayscale MRI (normalized to [0, 1])" },
            { label: "Output", value: "Pixel-wise probability map (sigmoid activation)" },
            { label: "Loss Function", value: "Binary Cross-Entropy + Dice Loss (BCE + Dice Loss)" },
            { label: "Optimizer", value: "Adam (learning rate = 1e-4)" },
            {
                label: "Callbacks",
                value: "ModelCheckpoint (best val_dice_coefficient), EarlyStopping (patience = 10), ReduceLROnPlateau (factor = 0.5, patience = 5)",
            },
            { label: "Training", value: "Up to 50 epochs with early stopping on validation loss" },
            { label: "Threshold", value: "0.5 on sigmoid probability map to produce binary mask" },
        ],
    },
    {
        id: "postprocessing",
        label: "Post-Processing",
        icon: Workflow,
        title: "Mask Post-Processing & ROI Generation",
        file: "BACKEND/segmentation.py · NOTEBOOKS/Tumor_ROI_Generation.ipynb",
        rows: [
            {
                label: "Connected Component Filtering",
                value: "Removes small disconnected artifacts smaller than 50 pixels (8-connectivity)",
            },
            {
                label: "Morphological Closing",
                value: "Fills small holes using a 3 × 3 elliptical structuring element (1 iteration)",
            },
            { label: "Tumor ROI Extraction", value: "Masks the preprocessed image with the refined binary mask" },
            {
                label: "ROI Overlay",
                value: "Creates a semi-transparent red blend with yellow contour boundary for visualization",
            },
        ],
    },
    {
        id: "glcm",
        label: "GLCM Features",
        icon: Microscope,
        title: "Feature Extraction (GLCM)",
        file: "BACKEND/features.py · NOTEBOOKS/Feauture_Extraction_1.ipynb",
        rows: [
            { label: "Bounding Box Crop", value: "Crops ROI to the tightest bounding box around non-zero tumor pixels" },
            { label: "Intensity Quantization", value: "Normalizes and quantizes ROI to 32 gray levels" },
            {
                label: "GLCM Computation",
                value: "Distances [1, 2, 3, 4] · Angles [0°, 45°, 90°, 135°] · Symmetric and normalized",
            },
            {
                label: "Property Extraction",
                value: "contrast, dissimilarity, homogeneity, energy, correlation, ASM (6 Haralick properties per distance-angle pair)",
            },
            { label: "Total Features", value: "6 × 4 × 4 = 96" },
        ],
    },
    {
        id: "pca",
        label: "PCA",
        icon: Layers,
        title: "Dimensionality Reduction (PCA)",
        file: "DATASET/Features(1)/scaler.pkl · pca.pkl",
        rows: [
            { label: "Scaling", value: "StandardScaler applied to the 96 GLCM features (fitted on training data)" },
            { label: "Reduction", value: "PCA reduces 96 features → 5 principal components" },
            { label: "Saved Artifacts", value: "scaler.pkl and pca.pkl in DATASET/Features(1)/" },
        ],
    },
    {
        id: "classification",
        label: "SVM + KNN",
        icon: Scale,
        title: "Classification (SVM + KNN)",
        file: "NOTEBOOKS/Training_SVM.ipynb · NOTEBOOKS/Training_KNN_Final.ipynb",
        rows: [
            { label: "SVM · Tuning", value: "GridSearchCV with 3-fold stratified cross-validation" },
            { label: "SVM · Best Parameters", value: "C = 10, kernel = linear" },
            { label: "SVM · Probabilities", value: "probability=True enabled for predict_proba() support" },
            {
                label: "SVM · Features",
                value: "Trained on PCA-transformed features (50 PCA components during training; 5 used in deployment)",
            },
            { label: "KNN · Tuning", value: "GridSearchCV with 3-fold cross-validation" },
            { label: "KNN · Best Parameters", value: "n_neighbors = 7, weights = distance, metric = manhattan" },
            { label: "KNN · Features", value: "Trained on PCA-transformed features" },
        ],
    },
]

const MODELS = [
    { model: "U-Net", role: "Tumor Segmentation", file: "MODELS/best_unet.keras", details: "Deep learning encoder-decoder; predicts pixel-wise tumor masks" },
    { model: "SVM", role: "Tumor Classification", file: "MODELS/final_svm.pkl", details: "Linear kernel SVM (C=10); classifies GLCM+PCA features into tumor types" },
    { model: "KNN", role: "Tumor Classification", file: "MODELS/pca_knn_glcm.joblib", details: "KNN (k=7, manhattan distance, distance-weighted); provides secondary classification" },
    { model: "StandardScaler", role: "Feature Scaling", file: "DATASET/Features(1)/scaler.pkl", details: "Z-score standardization of 96 GLCM features" },
    { model: "PCA", role: "Dimensionality Reduction", file: "DATASET/Features(1)/pca.pkl", details: "Reduces 96 features to 5 principal components" },
]

const DATASET_FACTS = [
    { label: "Source", value: "ArXiv preprint (Fateh et al., 2025)" },
    { label: "Total samples", value: "6,000 T1-weighted MRI slices (5,000 train / 1,000 test)" },
    { label: "Classes", value: "4 — Glioma, Meningioma, Pituitary Tumor, No Tumor" },
    { label: "Anatomical planes", value: "Axial, Coronal, Sagittal" },
    { label: "Annotations", value: "Pixel-wise segmentation masks reviewed by radiologists" },
]

const PROCESSED_DATASETS = [
    { name: "Classification/", text: "Classification images split into train/ and test/ with subfolders per class (glioma, meningioma, pituitary)" },
    { name: "Classification_Preprocessed/", text: "Preprocessed versions of classification images (train/test)" },
    { name: "Segmentation/", text: "Segmentation images and masks split into train/ and test/ with images/ and masks/ subfolders" },
    { name: "Preprocessed_segmented/", text: "Preprocessed segmentation images and masks (train/test)" },
    { name: "Tumor_ROI/", text: "Extracted tumor ROI images per class (train/test)" },
    { name: "Tumor_ROI_Morphology/", text: "ROI images after morphological post-processing (train/test)" },
    { name: "Features(1)/", text: "GLCM features (glcm_train.csv, glcm_test.csv), PCA-transformed features (pca_train.csv, pca_test.csv), and fitted scaler.pkl / pca.pkl" },
]

const UNET_METRICS = [
    { label: "Dice Coefficient", value: 85.69 },
    { label: "IoU (Intersection over Union)", value: 74.96 },
    { label: "Precision", value: 89.02 },
    { label: "Recall / Sensitivity", value: 82.6 },
    { label: "Specificity", value: 99.78 },
    { label: "F1 Score", value: 85.69 },
    { label: "Pixel Accuracy", value: 99.42 },
]

const SVM_METRICS = [
    { label: "Accuracy", value: 83.86 },
    { label: "Precision (weighted)", value: 84.14 },
    { label: "Recall (weighted)", value: 83.73 },
    { label: "F1-Score (weighted)", value: 83.9 },
]

const KNN_METRICS = [
    { label: "Accuracy", value: 75.78 },
    { label: "Precision (weighted)", value: 76.98 },
    { label: "Recall (weighted)", value: 75.78 },
    { label: "F1-Score (weighted)", value: 75.67 },
]

type ClassRow = { cls: string; p: string; r: string; f1: string; n: number }

const SVM_CLASSES: ClassRow[] = [
    { cls: "Glioma", p: "0.87", r: "0.82", f1: "0.85", n: 234 },
    { cls: "Meningioma", p: "0.85", r: "0.88", f1: "0.87", n: 301 },
    { cls: "Pituitary", p: "0.80", r: "0.81", f1: "0.80", n: 295 },
]

const KNN_CLASSES: ClassRow[] = [
    { cls: "Glioma", p: "0.81", r: "0.60", f1: "0.69", n: 234 },
    { cls: "Meningioma", p: "0.84", r: "0.82", f1: "0.83", n: 301 },
    { cls: "Pituitary", p: "0.67", r: "0.82", f1: "0.73", n: 295 },
]

const ENDPOINTS = [
    { path: "/", method: "GET", text: "Health check — returns service status" },
    { path: "/health", method: "GET", text: "Backend health status" },
    { path: "/api/info", method: "GET", text: "System metadata (classes, resolution, models loaded)" },
    { path: "/api/sample-images", method: "GET", text: "Available test images grouped by class" },
    { path: "/api/sample-image/{class}/{file}", method: "GET", text: "Retrieve specific test image" },
    { path: "/api/predict", method: "POST", text: "Main inference endpoint — runs full pipeline on uploaded MRI" },
]

const TECH = [
    { category: "Language", items: ["Python"] },
    { category: "Deep Learning", items: ["TensorFlow / Keras (U-Net architecture)"] },
    { category: "Machine Learning", items: ["scikit-learn (SVM, KNN, PCA, StandardScaler, GridSearchCV)"] },
    { category: "Image Processing", items: ["OpenCV (cv2)", "scikit-image (graycomatrix, graycoprops)"] },
    { category: "Backend Framework", items: ["FastAPI", "Uvicorn", "Pydantic"] },
    { category: "Frontend Framework", items: ["Streamlit"] },
    { category: "Data Handling", items: ["NumPy", "Pandas"] },
    { category: "Serialization", items: ["joblib", "Keras .keras format"] },
    { category: "Visualization", items: ["Matplotlib", "Pillow (PIL)"] },
    { category: "HTTP Client", items: ["Requests"] },
    { category: "Development", items: ["Jupyter Notebooks"] },
]

const LIMITATIONS = [
    { title: "GPU Recommended", text: "U-Net inference benefits significantly from GPU acceleration. CPU inference is functional but slower." },
    { title: 'No "No Tumor" Class at Inference', text: "The deployed classification pipeline targets only three tumor types (glioma, meningioma, pituitary). It does not classify \"no tumor\" cases, even though the BRISC 2025 dataset includes a no-tumor class (used for segmentation training)." },
    { title: "Large Model Files", text: "The U-Net .keras files are approximately 355 MB each. They are excluded from version control and must be obtained separately." },
    { title: "Fixed Input Resolution", text: "All input images are resized to 256 × 256 pixels during preprocessing." },
    { title: "Dataset Dependency", text: "Running the full training pipeline requires the BRISC 2025 dataset. For inference only, the trained model artifacts suffice." },
    { title: "No requirements.txt", text: "Dependencies are not listed in a lockfile; they must be installed manually." },
    { title: "SVM vs KNN", text: "The KNN classifier (75.78%) underperforms the SVM classifier (83.86%). The dual-model approach allows comparison but should be interpreted accordingly." },
]

const FUTURE = [
    "Add a requirements.txt or pyproject.toml for reproducible dependency management",
    'Support for "No Tumor" classification — extend the pipeline to detect the absence of tumors',
    "3D MRI volume support — process full 3D MRI volumes instead of individual 2D slices",
    "Model ensembling — combine SVM and KNN predictions via weighted voting for improved accuracy",
    "Advanced segmentation architectures — evaluate Attention U-Net, U-Net++, or transformer-based models (e.g., Swin-UNETR)",
    "Data augmentation — apply on-the-fly augmentation during U-Net training for better generalization",
    "Docker containerization — package the application for portable deployment",
    "Batch inference — support batch processing of multiple MRI scans simultaneously",
    "DICOM format support — accept standard medical imaging DICOM files directly",
    "Model performance dashboard — integrate training history visualization and model comparison metrics",
]

const SETUP_CODE = `# 1. Clone the repository
git clone https://github.com/harshwadari/brain-mri-tumor-segmentation-classification.git
cd brain-mri-tumor-segmentation-classification

# 2. Create a virtual environment (recommended)
python -m venv venv
venv\\Scripts\\activate          # Windows
source venv/bin/activate        # macOS / Linux

# 3. Install dependencies
pip install tensorflow opencv-python scikit-learn scikit-image \\
            fastapi uvicorn pydantic streamlit requests \\
            numpy pandas matplotlib Pillow joblib`

const BACKEND_CODE = `# Step 1 — start the FastAPI backend (http://127.0.0.1:8000)
python run_backend.py

# or
uvicorn BACKEND.main:app --host 127.0.0.1 --port 8000`

const FRONTEND_CODE = `# Step 2 — start the Streamlit frontend (http://localhost:8501)
python app.py

# or
streamlit run FRONTEND/app.py`

const TREE = `BE_Major_Project/
├── app.py                 # Root launcher — runs Streamlit frontend
├── run_backend.py         # Launches FastAPI backend via uvicorn
├── LICENSE                # MIT License
│
├── BACKEND/               # FastAPI REST API backend
│   ├── main.py            # App definition, CORS, lifespan, endpoints
│   ├── config.py          # Paths, hyperparameters, GLCM config, class names
│   ├── models.py          # ModelManager singleton — loads & runs U-Net, SVM, KNN
│   ├── preprocessing.py   # Grayscale, resize, denoise, z-score
│   ├── segmentation.py    # Mask cleaning, closing, ROI extraction, overlay
│   ├── features.py        # GLCM feature extraction (96 features)
│   ├── schemas.py         # Pydantic response models
│   └── utils.py           # Image decode/encode (bytes ↔ base64)
│
├── FRONTEND/              # Streamlit web dashboard
│   ├── app.py             # Upload, pipeline animation, results display
│   └── utils.py           # HTTP client — health check, predict, samples
│
├── NOTEBOOKS/             # Training, evaluation, data analysis
│   ├── Data_Analysis.ipynb
│   ├── DATA_ANALYSIS_SEGMENTATION.ipynb
│   ├── preprocessing.ipynb
│   ├── Preprocessing_Segmented_Dataset.ipynb
│   ├── Training_U-Net.ipynb
│   ├── U-Net_Evaluation.ipynb
│   ├── Tumor_ROI_Generation.ipynb
│   ├── Feauture_Extraction_1.ipynb
│   ├── Training_SVM.ipynb
│   └── Training_KNN_Final.ipynb
│
├── MODELS/                # Trained artifacts (git-ignored)
├── DATASET/               # Processed datasets (git-ignored)
├── brisc2025/             # Raw BRISC 2025 dataset (git-ignored)
└── Images/                # Miscellaneous project images`

/* -------------------------------------------------------------------------- */
/*  Hooks                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Pointer-driven 3D tilt. Writes CSS variables directly to the element
 * (no React re-renders). Only active for mouse / pen on hover-capable devices
 * and disabled when the user prefers reduced motion.
 */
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

/** Becomes true once the element scrolls into view (stays true afterwards). */
function useInView<T extends HTMLElement>() {
    const ref = useRef<T>(null)
    const [inView, setInView] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        if (typeof IntersectionObserver === "undefined") {
            setInView(true)
            return
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.25 }
        )
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return [ref, inView] as const
}

/* -------------------------------------------------------------------------- */
/*  Small building blocks                                                      */
/* -------------------------------------------------------------------------- */

const iconButton =
    "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0b0f1a]"

function TiltCard({
    children,
    className = "",
    max = 5,
    depth = 14,
}: {
    children: ReactNode
    className?: string
    max?: number
    depth?: number
}) {
    const ref = useTilt<HTMLDivElement>(max)

    return (
        <div className="h-full" style={{ perspective: "1000px" }}>
            <div
                ref={ref}
                className={`group relative h-full rounded-2xl border border-slate-200 bg-white transition-[transform,border-color,box-shadow] duration-300 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/10 dark:border-slate-800 dark:bg-[#11162a] ${className}`}
                style={{
                    transformStyle: "preserve-3d",
                    transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
                }}
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                        transform: "translateZ(1px)",
                        background:
                            "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(99,102,241,0.15), rgba(168,85,247,0.05) 40%, transparent 70%)",
                    }}
                />
                <div className="relative h-full" style={{ transform: `translateZ(${depth}px)` }}>
                    {children}
                </div>
            </div>
        </div>
    )
}

function SectionHeading({
    index,
    title,
    subtitle,
}: {
    index: string
    title: string
    subtitle?: string
}) {
    return (
        <FadeIn>
            <div className="mb-10">
                <h2 className="flex items-center gap-4 text-3xl font-bold sm:text-4xl">
                    <span className="text-indigo-500">{index}</span>
                    <span>{title}</span>
                    <span
                        aria-hidden="true"
                        className="hidden h-px flex-1 bg-gradient-to-r from-indigo-500/40 to-transparent sm:block"
                    />
                </h2>
                {subtitle && (
                    <p className="mt-3 max-w-3xl text-base text-slate-600 dark:text-slate-400 sm:text-lg">
                        {subtitle}
                    </p>
                )}
            </div>
        </FadeIn>
    )
}

function Pill({ children }: { children: ReactNode }) {
    return (
        <span className="rounded-full border border-slate-200/70 bg-slate-100 px-3 py-1 text-sm font-medium text-indigo-600 dark:border-slate-700/50 dark:bg-slate-800/50 dark:text-indigo-300">
            {children}
        </span>
    )
}

function CodeBlock({ code, label }: { code: string; label: string }) {
    return (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0b0f1a]">
            <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-purple-500/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-400/50" />
                <span className="ml-2 font-mono text-xs text-slate-500 dark:text-slate-400">{label}</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <code>{code}</code>
            </pre>
        </div>
    )
}

function MetricBar({ label, value }: { label: string; value: number }) {
    const [ref, inView] = useInView<HTMLDivElement>()

    return (
        <div ref={ref}>
            <div className="mb-1.5 flex items-baseline justify-between gap-4 text-sm">
                <span className="text-slate-600 dark:text-slate-400">{label}</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">{value.toFixed(2)}%</span>
            </div>
            <div
                role="progressbar"
                aria-label={label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={value}
                className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
            >
                <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-[width] duration-1000 ease-out motion-reduce:transition-none"
                    style={{ width: inView ? `${value}%` : "0%" }}
                />
            </div>
        </div>
    )
}

function ClassTable({ rows, caption }: { rows: ClassRow[]; caption: string }) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
                <caption className="sr-only">{caption}</caption>
                <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        <th scope="col" className="py-2 pr-4 font-semibold">Class</th>
                        <th scope="col" className="py-2 pr-4 font-semibold">Precision</th>
                        <th scope="col" className="py-2 pr-4 font-semibold">Recall</th>
                        <th scope="col" className="py-2 pr-4 font-semibold">F1-Score</th>
                        <th scope="col" className="py-2 font-semibold">Support</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((r) => (
                        <tr key={r.cls} className="border-b border-slate-100 last:border-0 dark:border-slate-800/60">
                            <th scope="row" className="py-2.5 pr-4 font-medium text-slate-900 dark:text-white">{r.cls}</th>
                            <td className="py-2.5 pr-4 font-mono text-slate-600 dark:text-slate-400">{r.p}</td>
                            <td className="py-2.5 pr-4 font-mono text-slate-600 dark:text-slate-400">{r.r}</td>
                            <td className="py-2.5 pr-4 font-mono text-indigo-600 dark:text-indigo-300">{r.f1}</td>
                            <td className="py-2.5 font-mono text-slate-600 dark:text-slate-400">{r.n}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

/* -------------------------------------------------------------------------- */
/*  Hero 3D artwork: layered pipeline stack (decorative, not real scans)       */
/* -------------------------------------------------------------------------- */

type LayerKind = "pre" | "mask" | "roi" | "overlay"

const STACK_LAYERS: { kind: LayerKind; label: string }[] = [
    { kind: "pre", label: "Preprocessed" },
    { kind: "mask", label: "Segmentation Mask" },
    { kind: "roi", label: "Extracted ROI" },
    { kind: "overlay", label: "ROI Overlay" },
]

function LayerArt({ kind }: { kind: LayerKind }) {
    return (
        <svg
            viewBox="0 0 120 120"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            aria-hidden="true"
            focusable={false}
            className="h-full w-full text-indigo-500 dark:text-indigo-400"
        >
            {(kind === "pre" || kind === "overlay") && (
                <>
                    <ellipse cx="60" cy="60" rx="44" ry="50" strokeOpacity={0.5} />
                    <ellipse cx="60" cy="60" rx="32" ry="38" strokeOpacity={0.25} />
                    <path d="M60 14V106" strokeOpacity={0.25} strokeDasharray="3 4" />
                </>
            )}
            {kind === "pre" && (
                <path
                    d="M70 44c9-6 22-1 23 10s-6 20-17 19-17-8-15-17z"
                    fill="currentColor"
                    fillOpacity={0.18}
                    strokeOpacity={0.3}
                />
            )}
            {kind === "mask" && (
                <path
                    d="M70 44c9-6 22-1 23 10s-6 20-17 19-17-8-15-17z"
                    fill="currentColor"
                    fillOpacity={0.85}
                    stroke="none"
                />
            )}
            {kind === "roi" && (
                <>
                    <path
                        d="M70 44c9-6 22-1 23 10s-6 20-17 19-17-8-15-17z"
                        fill="currentColor"
                        fillOpacity={0.25}
                    />
                    {[
                        [74, 52],
                        [82, 50],
                        [88, 58],
                        [80, 60],
                        [72, 62],
                        [84, 68],
                        [76, 69],
                    ].map(([cx, cy]) => (
                        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.8" fill="currentColor" />
                    ))}
                </>
            )}
            {kind === "overlay" && (
                <>
                    <path
                        d="M70 44c9-6 22-1 23 10s-6 20-17 19-17-8-15-17z"
                        fill="currentColor"
                        fillOpacity={0.35}
                    />
                    <path
                        d="M67 41c11-8 29-2 31 13s-8 26-22 25-21-11-19-22z"
                        strokeDasharray="3 3"
                        strokeOpacity={0.9}
                    />
                </>
            )}
        </svg>
    )
}

function BrainStack() {
    const ref = useTilt<HTMLDivElement>(10)

    return (
        <div className="mx-auto w-full max-w-md" style={{ perspective: "1400px" }}>
            <div
                ref={ref}
                role="img"
                aria-label="Decorative layered illustration of the four pipeline output stages: preprocessed image, segmentation mask, extracted ROI, and ROI overlay"
                className="relative mx-auto h-[19rem] w-full transition-transform duration-300 sm:h-[22rem]"
                style={{
                    transformStyle: "preserve-3d",
                    transform: "rotateX(calc(14deg + var(--rx, 0deg))) rotateY(calc(-20deg + var(--ry, 0deg)))",
                }}
            >
                {STACK_LAYERS.map((layer, i) => (
                    <div
                        key={layer.kind}
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 h-36 w-36 -ml-[4.5rem] -mt-[4.5rem] sm:h-44 sm:w-44 sm:-ml-[5.5rem] sm:-mt-[5.5rem]"
                        style={{
                            transformStyle: "preserve-3d",
                            transform: `translate3d(${(i - 1.5) * 26}px, ${(1.5 - i) * 22}px, ${i * 52 - 78}px)`,
                        }}
                    >
                        <div className="relative h-full w-full rounded-2xl border border-indigo-500/30 bg-white/90 p-3 shadow-xl shadow-indigo-500/10 dark:border-indigo-400/20 dark:bg-[#11162a]/95">
                            <div className="h-[calc(100%-1.25rem)] rounded-lg bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/10">
                                <LayerArt kind={layer.kind} />
                            </div>
                            <span className="mt-1 block truncate text-center font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {layer.label}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

/* -------------------------------------------------------------------------- */
/*  Methodology tabs (accessible, keyboard navigable)                          */
/* -------------------------------------------------------------------------- */

function MethodologyTabs() {
    const [active, setActive] = useState(0)
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

    const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        const last = METHODOLOGY.length - 1
        let next = active
        if (e.key === "ArrowRight") next = active === last ? 0 : active + 1
        else if (e.key === "ArrowLeft") next = active === 0 ? last : active - 1
        else if (e.key === "Home") next = 0
        else if (e.key === "End") next = last
        else return
        e.preventDefault()
        setActive(next)
        tabRefs.current[next]?.focus()
    }

    const current = METHODOLOGY[active]
    const CurrentIcon = current.icon

    return (
        <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11162a]">
            <div
                role="tablist"
                aria-label="Methodology stages"
                onKeyDown={onKeyDown}
                className="flex gap-1 overflow-x-auto border-b border-slate-200 p-2 dark:border-slate-800"
            >
                {METHODOLOGY.map((m, i) => {
                    const Icon = m.icon
                    const selected = i === active
                    return (
                        <button
                            key={m.id}
                            ref={(node) => {
                                tabRefs.current[i] = node
                            }}
                            id={`method-tab-${m.id}`}
                            role="tab"
                            type="button"
                            aria-selected={selected}
                            aria-controls={`method-panel-${m.id}`}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => setActive(i)}
                            className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                                selected
                                    ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"
                                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white"
                            }`}
                        >
                            <Icon size={16} aria-hidden="true" />
                            {m.label}
                        </button>
                    )
                })}
            </div>

            <div
                key={current.id}
                role="tabpanel"
                id={`method-panel-${current.id}`}
                aria-labelledby={`method-tab-${current.id}`}
                tabIndex={0}
                className="p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:p-8"
            >
                <div className="mb-6 flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500 dark:text-indigo-400">
                        <CurrentIcon size={22} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">{current.title}</h3>
                        <p className="mt-1 break-words font-mono text-xs text-slate-500 dark:text-slate-400">{current.file}</p>
                    </div>
                </div>

                <dl className="grid gap-3">
                    {current.rows.map((row) => (
                        <div
                            key={row.label}
                            className="grid gap-1 rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-[#0b0f1a]/60 sm:grid-cols-[14rem_1fr] sm:gap-6"
                        >
                            <dt className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">{row.label}</dt>
                            <dd className="break-words text-sm leading-relaxed text-slate-600 dark:text-slate-400">{row.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    )
}

/* -------------------------------------------------------------------------- */
/*  Main component                                                             */
/* -------------------------------------------------------------------------- */

export default function BrainTumorProjectDescription() {
    return (
        <article
            aria-labelledby="brain-tumor-title"
            className="relative w-full overflow-hidden bg-white px-6 py-20 text-slate-900 dark:bg-[#0b0f1a] dark:text-slate-100"
        >
            {/* Ambient background accents */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-[40%] h-96 w-96 rounded-full bg-purple-500/10 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl space-y-24">
                {/* ------------------------------ Hero ------------------------------ */}
                <header>
                    <FadeIn>
                        <Link
                            href={LINKS.back}
                            className="mb-10 inline-flex items-center gap-2 rounded-md text-sm font-medium text-indigo-500 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                        >
                            <ArrowLeft size={16} aria-hidden="true" /> Back to Projects
                        </Link>
                    </FadeIn>

                    <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
                        <FadeIn delay={100}>
                            <div>
                                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 font-mono text-xs font-medium text-indigo-600 dark:text-indigo-300">
                                    <Activity size={14} aria-hidden="true" /> BE Major Project · Deep Learning + Machine Learning
                                </span>

                                <h1 id="brain-tumor-title" className="text-4xl font-bold leading-tight sm:text-5xl">
                                    Brain Tumor MRI{" "}
                                    <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                                        Segmentation &amp; Classification
                                    </span>
                                </h1>

                                <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                                    An end-to-end deep learning and machine learning pipeline for brain tumor segmentation and
                                    multi-class classification from T1-weighted MRI scans. The system segments tumor regions using a
                                    U-Net deep learning model, extracts GLCM texture features from the segmented ROI, reduces
                                    dimensionality with PCA, and classifies tumors into three categories — Glioma, Meningioma, and
                                    Pituitary — using dual SVM and KNN classifiers. A full-stack web application (FastAPI backend +
                                    Streamlit frontend) provides an interactive medical diagnostic interface.
                                </p>

                                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                                    {HERO_TAGS.map((tag) => (
                                        <li key={tag}>
                                            <Pill>{tag}</Pill>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-8 flex flex-wrap gap-4">
                                    <Link
                                        href={LINKS.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`${iconButton} bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30`}
                                    >
                                        Live Demo <ExternalLink size={16} aria-hidden="true" />
                                    </Link>
                                    <Link
                                        href={LINKS.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`${iconButton} border border-slate-200 text-slate-700 hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-indigo-300`}
                                    >
                                        <Github size={16} aria-hidden="true" /> View on GitHub
                                    </Link>
                                </div>
                            </div>
                        </FadeIn>

                        <FadeIn delay={250}>
                            <BrainStack />
                        </FadeIn>
                    </div>

                    {/* Stats */}
                    <ul className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {STATS.map((s, i) => (
                            <li key={s.label}>
                                <FadeIn delay={i * 100}>
                                    <TiltCard max={8} depth={18}>
                                        <div className="p-5 sm:p-6">
                                            <p className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
                                                {s.value}
                                            </p>
                                            <p className="mt-2 font-semibold text-slate-900 dark:text-white">{s.label}</p>
                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.sub}</p>
                                        </div>
                                    </TiltCard>
                                </FadeIn>
                            </li>
                        ))}
                    </ul>
                </header>

                {/* ---------------------------- Overview ---------------------------- */}
                <section aria-labelledby="overview-heading">
                    <SectionHeading index="01." title="Project Overview" />
                    <h3 id="overview-heading" className="sr-only">Project Overview</h3>
                    <div className="grid gap-8 lg:grid-cols-2">
                        <FadeIn>
                            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                                This project addresses the problem of automated brain tumor detection and classification from MRI
                                scans. Manual analysis of brain MRI images by radiologists is time-consuming and prone to
                                variability. This system automates the process through a multi-stage pipeline, and is implemented as
                                a deployable web application with a FastAPI REST backend and a Streamlit-based frontend dashboard.
                            </p>
                            <div className="mt-6 flex flex-wrap items-center gap-2">
                                <span className="text-sm font-semibold text-slate-900 dark:text-white">Target classes:</span>
                                {["Glioma", "Meningioma", "Pituitary"].map((c) => (
                                    <Pill key={c}>{c}</Pill>
                                ))}
                            </div>
                        </FadeIn>

                        <FadeIn delay={150}>
                            <ol className="space-y-3">
                                {OVERVIEW_STEPS.map((step, i) => (
                                    <li
                                        key={step}
                                        className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#11162a]"
                                    >
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 font-mono text-sm font-semibold text-indigo-600 dark:text-indigo-300">
                                            {i + 1}
                                        </span>
                                        <span className="pt-1 text-slate-700 dark:text-slate-300">{step}</span>
                                    </li>
                                ))}
                            </ol>
                        </FadeIn>
                    </div>
                </section>

                {/* ------------------------- Key features --------------------------- */}
                <section aria-labelledby="features-heading">
                    <SectionHeading index="02." title="Key Features" />
                    <h3 id="features-heading" className="sr-only">Key Features</h3>
                    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {FEATURES.map((f, i) => {
                            const Icon = f.icon
                            return (
                                <li key={f.title}>
                                    <FadeIn delay={(i % 4) * 100} >
                                        <TiltCard max={7} depth={16}>
                                            <div className="p-6">
                                                <span
                                                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 to-purple-500/15 text-indigo-500 dark:text-indigo-400"
                                                    style={{ transform: "translateZ(24px)" }}
                                                >
                                                    <Icon size={24} aria-hidden="true" />
                                                </span>
                                                <h4 className="mb-2 text-lg font-bold text-slate-900 transition-colors group-hover:text-indigo-500 dark:text-white dark:group-hover:text-indigo-400">
                                                    {f.title}
                                                </h4>
                                                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.text}</p>
                                            </div>
                                        </TiltCard>
                                    </FadeIn>
                                </li>
                            )
                        })}
                    </ul>
                </section>

                {/* --------------------------- Pipeline ----------------------------- */}
                <section aria-labelledby="pipeline-heading">
                    <SectionHeading
                        index="03."
                        title="Complete Pipeline Workflow"
                        subtitle="From a raw MRI upload to a classified tumor type with probability scores and pipeline visualizations."
                    />
                    <h3 id="pipeline-heading" className="sr-only">Pipeline Workflow</h3>
                    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                        {PIPELINE.map((step, i) => (
                            <li key={step.title} className="relative">
                                <FadeIn delay={(i % 5) * 80}>
                                    <TiltCard max={9} depth={18}>
                                        <div className="flex h-full flex-col p-5">
                                            <span
                                                className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 font-mono text-sm font-bold text-white shadow-md shadow-indigo-500/30"
                                                style={{ transform: "translateZ(26px)" }}
                                            >
                                                {i + 1}
                                            </span>
                                            <h4 className="font-bold text-slate-900 transition-colors group-hover:text-indigo-500 dark:text-white dark:group-hover:text-indigo-400">
                                                {step.title}
                                            </h4>
                                            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{step.detail}</p>
                                        </div>
                                    </TiltCard>
                                </FadeIn>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* -------------------------- Methodology --------------------------- */}
                <section aria-labelledby="methodology-heading">
                    <SectionHeading
                        index="04."
                        title="Methodology"
                        subtitle="Each stage of the pipeline, with the exact operations and parameters used."
                    />
                    <h3 id="methodology-heading" className="sr-only">Methodology</h3>
                    <FadeIn>
                        <MethodologyTabs />
                    </FadeIn>
                </section>

                {/* ---------------------------- Models ------------------------------ */}
                <section aria-labelledby="models-heading">
                    <SectionHeading index="05." title="Models and Algorithms" />
                    <h3 id="models-heading" className="sr-only">Models and Algorithms</h3>
                    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {MODELS.map((m, i) => (
                            <li key={m.model}>
                                <FadeIn delay={(i % 3) * 100}>
                                    <TiltCard max={6}>
                                        <div className="p-6">
                                            <div className="mb-3 flex items-center gap-3">
                                                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500 dark:text-indigo-400">
                                                    <Cpu size={20} aria-hidden="true" />
                                                </span>
                                                <div>
                                                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">{m.model}</h4>
                                                    <p className="text-sm text-indigo-600 dark:text-indigo-300">{m.role}</p>
                                                </div>
                                            </div>
                                            <p className="mb-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{m.details}</p>
                                            <code className="block break-all rounded-md bg-slate-100 px-2.5 py-1.5 font-mono text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                                                {m.file}
                                            </code>
                                        </div>
                                    </TiltCard>
                                </FadeIn>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* ---------------------------- Datasets ---------------------------- */}
                <section aria-labelledby="datasets-heading">
                    <SectionHeading
                        index="06."
                        title="Datasets"
                        subtitle="BRISC 2025 — BRain tumor Image Segmentation & Classification, a curated, expert-annotated T1-weighted MRI dataset."
                    />
                    <h3 id="datasets-heading" className="sr-only">Datasets</h3>
                    <div className="grid gap-6 lg:grid-cols-2">
                        <FadeIn>
                            <TiltCard max={4}>
                                <div className="p-6 sm:p-8">
                                    <div className="mb-5 flex items-center gap-3">
                                        <Database size={22} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                                        <h4 className="text-xl font-bold text-slate-900 dark:text-white">Primary Dataset: BRISC 2025</h4>
                                    </div>
                                    <dl className="space-y-3">
                                        {DATASET_FACTS.map((d) => (
                                            <div key={d.label} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-4">
                                                <dt className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">{d.label}</dt>
                                                <dd className="text-sm text-slate-600 dark:text-slate-400">{d.value}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                    <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                        Organized under <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800/60">brisc2025/</code>{" "}
                                        with <code className="font-mono text-xs">classification_task/</code>,{" "}
                                        <code className="font-mono text-xs">segmentation_task/</code>, and{" "}
                                        <code className="font-mono text-xs">no_tumor/</code>.
                                    </p>
                                </div>
                            </TiltCard>
                        </FadeIn>

                        <FadeIn delay={150}>
                            <TiltCard max={4}>
                                <div className="p-6 sm:p-8">
                                    <div className="mb-5 flex items-center gap-3">
                                        <Boxes size={22} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                                        <h4 className="text-xl font-bold text-slate-900 dark:text-white">Processed Datasets (DATASET/)</h4>
                                    </div>
                                    <ul className="space-y-3">
                                        {PROCESSED_DATASETS.map((d) => (
                                            <li key={d.name} className="text-sm">
                                                <code className="font-mono text-indigo-600 dark:text-indigo-300">{d.name}</code>
                                                <span className="text-slate-600 dark:text-slate-400"> — {d.text}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </TiltCard>
                        </FadeIn>
                    </div>
                </section>

                {/* ---------------------------- Results ----------------------------- */}
                <section aria-labelledby="results-heading">
                    <SectionHeading
                        index="07."
                        title="Results / Evaluation"
                        subtitle="Measured on the held-out test set."
                    />
                    <h3 id="results-heading" className="sr-only">Results</h3>

                    <div className="grid gap-6 lg:grid-cols-2">
                        <FadeIn>
                            <TiltCard max={3}>
                                <div className="p-6 sm:p-8">
                                    <div className="mb-1 flex items-center gap-3">
                                        <Gauge size={22} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                                        <h4 className="text-xl font-bold text-slate-900 dark:text-white">U-Net Segmentation</h4>
                                    </div>
                                    <p className="mb-6 font-mono text-xs text-slate-500 dark:text-slate-400">U-Net_Evaluation.ipynb · Test set</p>
                                    <div className="space-y-4">
                                        {UNET_METRICS.map((m) => (
                                            <MetricBar key={m.label} label={m.label} value={m.value} />
                                        ))}
                                    </div>
                                </div>
                            </TiltCard>
                        </FadeIn>

                        <div className="grid gap-6">
                            <FadeIn delay={100}>
                                <TiltCard max={3}>
                                    <div className="p-6 sm:p-8">
                                        <div className="mb-1 flex items-center gap-3">
                                            <Scale size={22} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                                            <h4 className="text-xl font-bold text-slate-900 dark:text-white">SVM Classification</h4>
                                        </div>
                                        <p className="mb-6 font-mono text-xs text-slate-500 dark:text-slate-400">Training_SVM.ipynb · 830 test samples</p>
                                        <div className="mb-6 space-y-4">
                                            {SVM_METRICS.map((m) => (
                                                <MetricBar key={m.label} label={m.label} value={m.value} />
                                            ))}
                                        </div>
                                        <ClassTable rows={SVM_CLASSES} caption="SVM per-class classification report" />
                                    </div>
                                </TiltCard>
                            </FadeIn>

                            <FadeIn delay={200}>
                                <TiltCard max={3}>
                                    <div className="p-6 sm:p-8">
                                        <div className="mb-1 flex items-center gap-3">
                                            <Scale size={22} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                                            <h4 className="text-xl font-bold text-slate-900 dark:text-white">KNN Classification</h4>
                                        </div>
                                        <p className="mb-6 font-mono text-xs text-slate-500 dark:text-slate-400">Training_KNN_Final.ipynb · 830 test samples</p>
                                        <div className="mb-6 space-y-4">
                                            {KNN_METRICS.map((m) => (
                                                <MetricBar key={m.label} label={m.label} value={m.value} />
                                            ))}
                                        </div>
                                        <div className="mb-6 flex flex-wrap gap-2">
                                            <Pill>Macro AUC 0.9107</Pill>
                                            <Pill>Weighted AUC 0.9113</Pill>
                                        </div>
                                        <ClassTable rows={KNN_CLASSES} caption="KNN per-class classification report" />
                                    </div>
                                </TiltCard>
                            </FadeIn>
                        </div>
                    </div>

                    <FadeIn delay={100}>
                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#11162a]">
                                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">Best SVM hyperparameters</p>
                                <p className="mt-1 font-mono text-sm text-slate-700 dark:text-slate-300">C = 10, kernel = linear</p>
                            </div>
                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#11162a]">
                                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">Best KNN hyperparameters</p>
                                <p className="mt-1 font-mono text-sm text-slate-700 dark:text-slate-300">
                                    n_neighbors = 7, weights = distance, metric = manhattan
                                </p>
                            </div>
                        </div>
                    </FadeIn>
                </section>

                {/* ------------------------ Project structure ----------------------- */}
                <section aria-labelledby="structure-heading">
                    <SectionHeading index="08." title="Project Structure" />
                    <h3 id="structure-heading" className="sr-only">Project Structure</h3>
                    <FadeIn>
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11162a]">
                            <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-3 dark:border-slate-800">
                                <FolderTree size={16} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">BE_Major_Project</span>
                            </div>
                            <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                                <code>{TREE}</code>
                            </pre>
                        </div>
                    </FadeIn>
                </section>

                {/* ------------------------ Setup & running ------------------------- */}
                <section aria-labelledby="setup-heading">
                    <SectionHeading
                        index="09."
                        title="Installation & Running"
                        subtitle="The application runs as two separate processes: a FastAPI backend and a Streamlit frontend."
                    />
                    <h3 id="setup-heading" className="sr-only">Installation and Running</h3>

                    <div className="grid gap-6 lg:grid-cols-2">
                        <FadeIn>
                            <div className="space-y-4">
                                <h4 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                                    <Terminal size={18} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" /> Setup
                                </h4>
                                <CodeBlock code={SETUP_CODE} label="terminal" />
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    Python 3.x (developed with Anaconda). GPU support (NVIDIA CUDA + cuDNN) is recommended for U-Net
                                    inference. A <code className="font-mono text-xs">requirements.txt</code> is not present in the
                                    repository, so install the dependencies manually.
                                </p>
                            </div>
                        </FadeIn>

                        <FadeIn delay={150}>
                            <div className="space-y-4">
                                <h4 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                                    <Rocket size={18} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" /> Run
                                </h4>
                                <CodeBlock code={BACKEND_CODE} label="terminal 1 · backend" />
                                <CodeBlock code={FRONTEND_CODE} label="terminal 2 · frontend" />
                            </div>
                        </FadeIn>
                    </div>

                    <FadeIn delay={100}>
                        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#11162a] sm:p-8">
                            <h4 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">Using the Application</h4>
                            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {[
                                    ["Check Connectivity", "The sidebar shows the backend connection status."],
                                    ["Upload an MRI Scan", "Use the file uploader (supports JPG, JPEG, PNG), or select a Quick-Demo sample from the sidebar dropdown."],
                                    ['Click "Analyze Image"', "Watch the animated 8-stage pipeline progress."],
                                    ["View Results", "See dual SVM/KNN classification with probability charts, the 5-stage image pipeline, and detailed diagnostic data."],
                                ].map(([title, text], i) => (
                                    <li key={title} className="flex gap-3">
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                                            {i + 1}
                                        </span>
                                        <div>
                                            <p className="font-semibold text-slate-900 dark:text-white">{title}</p>
                                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{text}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </FadeIn>
                </section>

                {/* ----------------------------- API -------------------------------- */}
                <section aria-labelledby="api-heading">
                    <SectionHeading index="10." title="API Endpoints" />
                    <h3 id="api-heading" className="sr-only">API Endpoints</h3>
                    <FadeIn>
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11162a]">
                            <ul className="divide-y divide-slate-100 dark:divide-slate-800/70">
                                {ENDPOINTS.map((e) => (
                                    <li
                                        key={`${e.method}-${e.path}`}
                                        className="grid gap-2 px-5 py-4 transition-colors hover:bg-indigo-500/5 sm:grid-cols-[5rem_18rem_1fr] sm:items-center sm:gap-4"
                                    >
                                        <span
                                            className={`w-fit rounded-md px-2.5 py-1 font-mono text-xs font-bold ${
                                                e.method === "POST"
                                                    ? "bg-purple-500/15 text-purple-600 dark:text-purple-300"
                                                    : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"
                                            }`}
                                        >
                                            {e.method}
                                        </span>
                                        <code className="break-all font-mono text-sm text-slate-900 dark:text-white">{e.path}</code>
                                        <span className="text-sm text-slate-600 dark:text-slate-400">{e.text}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </FadeIn>
                </section>

                {/* ------------------------- Technologies --------------------------- */}
                <section aria-labelledby="tech-heading">
                    <SectionHeading index="11." title="Technologies Used" />
                    <h3 id="tech-heading" className="sr-only">Technologies Used</h3>
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {TECH.map((t, i) => (
                            <li key={t.category}>
                                <FadeIn delay={(i % 3) * 80}>
                                    <TiltCard max={5}>
                                        <div className="p-5">
                                            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                                                {t.category}
                                            </h4>
                                            <ul className="flex flex-wrap gap-2">
                                                {t.items.map((item) => (
                                                    <li key={item}>
                                                        <Pill>{item}</Pill>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </TiltCard>
                                </FadeIn>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* -------------------- Limitations & future work -------------------- */}
                <section aria-labelledby="notes-heading">
                    <SectionHeading index="12." title="Limitations & Future Improvements" />
                    <h3 id="notes-heading" className="sr-only">Limitations and Future Improvements</h3>

                    <div className="grid gap-8 lg:grid-cols-2">
                        <FadeIn>
                            <div>
                                <h4 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                                    <AlertTriangle size={18} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" /> Limitations / Notes
                                </h4>
                                <ul className="space-y-3">
                                    {LIMITATIONS.map((l) => (
                                        <li
                                            key={l.title}
                                            className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#11162a]"
                                        >
                                            <p className="font-semibold text-slate-900 dark:text-white">{l.title}</p>
                                            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{l.text}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </FadeIn>

                        <FadeIn delay={150}>
                            <div>
                                <h4 className="mb-1 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                                    <Rocket size={18} className="text-indigo-500 dark:text-indigo-400" aria-hidden="true" /> Future Improvements
                                </h4>
                                <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                                    Suggested enhancements — not currently implemented in the project.
                                </p>
                                <ul className="space-y-3">
                                    {FUTURE.map((f) => (
                                        <li
                                            key={f}
                                            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-[#11162a] dark:text-slate-400"
                                        >
                                            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                                            <span>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* ------------------------------ Footer ---------------------------- */}
                <FadeIn>
                    <footer className="border-t border-slate-200 pt-10 text-center dark:border-slate-800">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Licensed under the MIT License · Copyright (c) 2026 Harsh Wadari
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
                            <Link
                                href={LINKS.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-md font-medium text-indigo-500 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                            >
                                <Github size={16} aria-hidden="true" /> Source Code
                            </Link>
                            <Link
                                href={LINKS.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-md font-medium text-indigo-500 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                            >
                                Live Demo <ExternalLink size={16} aria-hidden="true" />
                            </Link>
                            <Link
                                href={LINKS.back}
                                className="inline-flex items-center gap-2 rounded-md font-medium text-indigo-500 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                            >
                                <ArrowLeft size={16} aria-hidden="true" /> Back to Projects
                            </Link>
                        </div>
                    </footer>
                </FadeIn>
            </div>
        </article>
    )
}