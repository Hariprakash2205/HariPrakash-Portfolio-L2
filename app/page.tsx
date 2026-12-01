
"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  BrainCircuit,
  Code2,
  GraduationCap,
  Puzzle,
  Mail,
  Sparkles,
  Trophy,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

const aboutPixelTiles = Array.from({ length: 256 }, (_, index) => ({
  index,
  x: ((index % 16) / 15) * 100,
  y: (Math.floor(index / 16) / 15) * 100,
  delay: ((index * 37) % 113) / 1000,
}));

const projects = [
  {
    number: "01",
    name: "SmartRx",
    category: "AI · Healthcare",
    description:
      "An AI-powered prescription digitization platform combining OCR and NLP to help transform handwritten prescriptions into structured information.",
    details:
      "SmartRx explores how computer vision and language processing can make handwritten prescription information easier to review and manage. The workflow includes image preprocessing, text extraction, structured parsing, and a human review step.",
    features: [
      "OCR pipeline with image cleanup and structured extraction",
      "Async prescription processing with human-in-the-loop review",
      "Confidence scoring, audit trail, and secure patient records",
    ],
    tags: ["Python", "Django REST Framework", "React + TypeScript", "PostgreSQL", "OpenCV", "Tesseract OCR", "spaCy", "Docker", "GitHub Actions"],
    icon: BrainCircuit,
  },
  {
    number: "02",
    name: "SmartStock",
    category: "Full Stack · Inventory",
    description:
      "An inventory management project designed to organize stock information through a modern web interface and backend services.",
    details:
      "SmartStock brings inventory workflows into a clean web application, connecting a responsive frontend with Django REST services for managing and retrieving stock records.",
    features: [
      "Inventory and stock movement management with validated REST APIs",
      "Role-based access, search, and low-stock monitoring",
      "Automated tests and containerized deployment workflow",
    ],
    tags: ["Vue 3 + TypeScript", "Vite", "Tailwind CSS", "Django REST Framework", "PostgreSQL", "Docker", "GitHub Actions", "Pytest"],
    icon: Code2,
  },
  {
    number: "03",
    name: "Stock Market Analysis",
    category: "Data Science · Forecasting",
    description:
      "A data analysis project exploring market trends and forecasting techniques to understand patterns in financial data.",
    details:
      "This project studies historical market data through exploratory analysis and time-series forecasting, comparing statistical and machine-learning approaches to identify patterns.",
    features: [
      "Market data ingestion, cleaning, and exploratory analysis",
      "ARIMA and XGBoost forecasts evaluated with walk-forward validation",
      "Interactive analytics with model metrics and forecast visualizations",
    ],
    tags: ["Python", "Pandas + NumPy", "Statsmodels / ARIMA", "XGBoost", "Scikit-learn", "Plotly", "FastAPI", "MLflow", "Docker", "GitHub Actions"],
    icon: Sparkles,
  },
  {
    number: "04",
    name: "Housing Price Prediction",
    category: "Machine Learning · Regression",
    description:
      "A machine-learning project that estimates housing prices from relevant property features and historical data.",
    details:
      "The project uses a structured dataset to explore the relationship between property attributes and price, then trains a regression model to produce estimated values.",
    features: [
      "Feature engineering and reproducible preprocessing pipelines",
      "Compare baseline regression with XGBoost / LightGBM models",
      "Hyperparameter tuning, model evaluation, and a prediction API",
    ],
    tags: ["Python", "Pandas + NumPy", "Scikit-learn Pipelines", "XGBoost / LightGBM", "FastAPI", "PostgreSQL", "Docker", "Pytest", "GitHub Actions"],
    icon: Code2,
  },
];

const skills = [
  "Python",
  "SQL",
  "Machine Learning",
  "Data Analytics",
  "Power BI",
  "React",
  "Django",
  "Generative AI",
];

export default function Home() {
  const [openProject, setOpenProject] = useState<number | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<{ src: string; title: string } | null>(null);
  const [selectedAchievement, setSelectedAchievement] = useState<number | null>(null);
  const [topScorerCurtainOpen, setTopScorerCurtainOpen] = useState(false);
  const [topScorerImage, setTopScorerImage] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const [learningImage, setLearningImage] = useState<{ src: string; alt: string } | null>(null);
  const [leadershipPuzzleSolved, setLeadershipPuzzleSolved] = useState(false);
  const [aboutRevealed, setAboutRevealed] = useState(false);
  const [aboutCoverVisible, setAboutCoverVisible] = useState(true);
  const [contactLetterOpen, setContactLetterOpen] = useState(false);
  const [aboutScratchedTiles, setAboutScratchedTiles] = useState<number[]>([]);
  const [aboutIsScratching, setAboutIsScratching] = useState(false);
  const aboutPixelBoxRef = useRef<HTMLDivElement>(null);
  const aboutPixelSources = ["/pixel.jpeg"];
  const aboutScratchProgress = aboutScratchedTiles.length / 256;

  const scratchAboutPixel = (event: PointerEvent<HTMLDivElement>) => {
    const box = aboutPixelBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const col = Math.max(0, Math.min(15, Math.floor(((event.clientX - rect.left) / rect.width) * 16)));
    const row = Math.max(0, Math.min(15, Math.floor(((event.clientY - rect.top) / rect.height) * 16)));
    const touched: number[] = [];
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const x = col + dx;
        const y = row + dy;
        if (x >= 0 && x < 16 && y >= 0 && y < 16) touched.push(y * 16 + x);
      }
    }

    setAboutScratchedTiles((previous) => {
      const next = new Set(previous);
      touched.forEach((tile) => next.add(tile));
      return Array.from(next);
    });
  };

  useEffect(() => {
    if (aboutScratchedTiles.length >= 256) {
      setAboutRevealed(true);
      setAboutCoverVisible(false);
    }
  }, [aboutScratchedTiles.length]);
  const leadershipPuzzleTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!learningImage) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLearningImage(null);
    };

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [learningImage]);

  // Keep the page behind the milestone completely still while the modal is open.
  useEffect(() => {
    if (selectedAchievement === null) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [selectedAchievement]);

  return (
    <main id="top" className="portfolio-theme min-h-screen overflow-hidden bg-transparent text-[#F2F3F5]">

      <style jsx global>{`
        .portfolio-theme {
          --theme-storm-grey: #5A6068;
          --theme-matte-black: #1C1D20;
          --theme-black-deep: #141518;
          --theme-light-text: #F2F3F5;
          --theme-safety-orange: #FF5F00;
          position: relative;
          isolation: isolate;
          color: var(--theme-light-text);
          background: linear-gradient(125deg, #5A6068 0%, #4E545C 32%, #646A72 64%, #5A6068 100%) !important;
          background-size: 320% 320% !important;
          animation: portfolioStormGreyFlow 22s ease-in-out infinite;
        }

        .portfolio-theme h1,
        .portfolio-theme h2,
        .portfolio-theme h3,
        .portfolio-theme h4,
        .portfolio-theme h5,
        .portfolio-theme h6 {
          color: var(--theme-light-text) !important;
        }

        .portfolio-theme h1 span.bg-clip-text {
          background-image: linear-gradient(90deg, #F2F3F5 0%, #FF5F00 100%) !important;
        }

        .portfolio-theme .text-white,
        .portfolio-theme [class*="text-white/"] {
          color: rgba(242, 243, 245, 0.84) !important;
        }

        .portfolio-theme [class*="text-cyan-"],
        .portfolio-theme [class*="text-blue-"],
        .portfolio-theme [class*="text-emerald-"],
        .portfolio-theme [class*="text-green-"],
        .portfolio-theme [class*="text-violet-"],
        .portfolio-theme [class*="text-purple-"],
        .portfolio-theme [class*="text-pink-"],
        .portfolio-theme [class*="text-rose-"],
        .portfolio-theme [class*="text-amber-"],
        .portfolio-theme [class*="text-teal-"] {
          color: var(--theme-safety-orange) !important;
        }

        .portfolio-theme [class*="border-cyan-"],
        .portfolio-theme [class*="border-blue-"],
        .portfolio-theme [class*="border-emerald-"],
        .portfolio-theme [class*="border-green-"],
        .portfolio-theme [class*="border-violet-"],
        .portfolio-theme [class*="border-purple-"],
        .portfolio-theme [class*="border-pink-"],
        .portfolio-theme [class*="border-rose-"],
        .portfolio-theme [class*="border-amber-"],
        .portfolio-theme [class*="border-teal-"] {
          border-color: rgba(255, 95, 0, 0.34) !important;
        }

        .portfolio-theme [class*="bg-cyan-"],
        .portfolio-theme [class*="bg-blue-"],
        .portfolio-theme [class*="bg-emerald-"],
        .portfolio-theme [class*="bg-green-"],
        .portfolio-theme [class*="bg-violet-"],
        .portfolio-theme [class*="bg-purple-"],
        .portfolio-theme [class*="bg-pink-"],
        .portfolio-theme [class*="bg-rose-"],
        .portfolio-theme [class*="bg-amber-"],
        .portfolio-theme [class*="bg-teal-"] {
          background-color: rgba(255, 95, 0, 0.12) !important;
        }

        .portfolio-theme a[class*="rounded-full"][class*="px-"],
        .portfolio-theme button[class*="rounded-full"][class*="px-"] {
          background: var(--theme-safety-orange) !important;
          color: var(--theme-matte-black) !important;
          border-color: var(--theme-safety-orange) !important;
          box-shadow: 0 8px 26px rgba(255, 95, 0, 0.12);
        }

        .portfolio-theme a[class*="rounded-full"][class*="px-"]:hover,
        .portfolio-theme button[class*="rounded-full"][class*="px-"]:hover {
          background: #FF8A42 !important;
          color: var(--theme-matte-black) !important;
          border-color: #FF8A42 !important;
          box-shadow: 0 10px 32px rgba(255, 95, 0, 0.24);
        }

        .portfolio-theme a:focus-visible,
        .portfolio-theme button:focus-visible {
          outline: 2px solid var(--theme-safety-orange);
          outline-offset: 4px;
        }

        @keyframes portfolioStormGreyFlow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .portfolio-theme {
            animation: none;
          }
        }
      `}</style>
      <div className="mx-auto my-8 max-w-7xl rounded-3xl border border-[#F2F3F5]/10 bg-[#1C1D20]/90 shadow-2xl">
      {/* Background atmosphere */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute left-1/2 top-[-280px] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/[0.08] blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      </div>

      
{/* Navigation */}
<motion.header
  initial={{ opacity: 0, y: -15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: "easeOut" }}
  className="sticky top-0 z-50 bg-transparent px-5 pt-5 md:px-10"
>
  <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[#141518]/80 px-6 py-3.5 shadow-2xl backdrop-blur-2xl md:px-10">
    {/* Logo */}
    <a
      href="#top"
      className="group flex items-center gap-3"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sm font-semibold tracking-tight transition group-hover:border-cyan-300/40 group-hover:bg-cyan-300/10">
        H<span className="text-cyan-300">P</span>
      </span>

      <span className="hidden text-sm font-medium tracking-wide text-white/80 sm:block">
        Hari Prakash
      </span>
    </a>

    {/* Navigation links */}
    <nav className="hidden items-center gap-8 md:flex">
      {[
        { label: "Home", href: "#top" },
        { label: "Work", href: "#work" },
        { label: "Experience", href: "#experience" },
        { label: "Leadership", href: "#leadership" },
        { label: "Learning", href: "#learning" },
        { label: "About", href: "#about" },
      ].map((item) => (
        <a
          key={item.label}
          href={item.href}
          className="relative text-sm text-white/50 transition-colors duration-300 hover:text-white"
        >
          {item.label}
        </a>
      ))}
    </nav>

    {/* Contact button */}
    <a
      href="#contact"
      className="group inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/[0.06] px-5 py-2.5 text-sm font-medium text-cyan-100 transition duration-300 hover:border-cyan-200/60 hover:bg-cyan-300/10"
    >
      Let&apos;s talk
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  </div>
</motion.header>


      {/* Hero */}
      <section className="relative z-10 mx-auto grid min-h-[82vh] max-w-7xl items-center gap-14 px-6 py-16 md:grid-cols-[1.15fr_0.85fr] md:px-10 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2 text-xs text-cyan-200">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Building intelligent digital experiences
          </div>

          <p className="mb-4 text-sm tracking-[0.25em] text-white/45">
            HELLO, I&apos;M
          </p>

          <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[88px]">
            Hari
            <br />
            <span className="bg-gradient-to-r from-white via-white to-cyan-300 bg-clip-text text-transparent">
              Prakash.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-white/55 md:text-xl">
            I turn ideas, data and emerging AI into thoughtful solutions
            that make technology more useful.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-cyan-200"
            >
              Explore my work
              <ArrowDown className="h-4 w-4 transition group-hover:translate-y-1" />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=hprakashkathirvel@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm text-white/75 transition hover:border-white/40 hover:text-white"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </a>
          </div>

          <div className="mt-14 flex items-center gap-5 text-sm text-white/40">
            <a
              href="https://github.com/Hariprakash2205"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
              aria-label="GitHub profile"
            >
              <FaGithub className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/hari-prakash-k-55b3b0282/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
              aria-label="LinkedIn profile"
            >
              <FaLinkedin className="h-5 w-5" />
            </a>
            <span className="h-px w-12 bg-white/15" />
            <span>Based in India · Open to opportunities</span>
          </div>
        </motion.div>

        {/* Animated portrait */}
<motion.div
  initial={{ opacity: 0, y: 35, scale: 0.96 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
  className="relative mx-auto w-full max-w-[420px]"
>
  {/* Background glow */}
  <div className="absolute inset-8 rounded-[40px] bg-cyan-400/20 blur-[90px]" />

  {/* Decorative frame */}
  <motion.div
    animate={{ y: [0, -8, 0] }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="relative"
  >
    <div className="absolute -inset-3 rounded-[34px] border border-cyan-300/15" />

    <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 bg-[#141518]">
      <Image
        src="/Hari.jpeg"
        alt="Hari Prakash"
        fill
        priority
        sizes="(max-width: 768px) 90vw, 420px"
        className="object-cover object-top"
      />

      {/* Image shading */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#141518]/80 via-transparent to-transparent" />

      {/* Name inside the image */}
      <div className="absolute bottom-7 left-7">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/80">
          Analyst · AI · Software
        </p>
        <p className="mt-2 text-2xl font-semibold tracking-tight text-white">
          Hari Prakash
        </p>
      </div>
    </div>
  </motion.div>

  {/* Floating availability card */}
  <motion.div
    animate={{ y: [0, -6, 0] }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute -left-5 top-[18%] rounded-2xl border border-white/10 bg-[#141518]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:-left-10"
  >
    <div className="flex items-center gap-2">
      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]" />
      <span className="text-xs font-medium text-white/80">
        Open to opportunities
      </span>
    </div>
  </motion.div>

  {/* Floating focus card */}
  <motion.div
    animate={{ y: [0, 6, 0] }}
    transition={{
      duration: 4.5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute -right-4 bottom-[15%] rounded-2xl border border-white/10 bg-[#141518]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:-right-8"
  >
    <p className="text-[10px] uppercase tracking-widest text-white/40">
      Currently exploring
    </p>
    <p className="mt-1 text-sm font-medium text-cyan-100">
      AI & Intelligent Systems
    </p>
  </motion.div>
</motion.div>

  </section>

      {/* Enhanced Intro Strip — the existing three questions */}
      <section className="relative z-10 overflow-hidden border-y border-white/[0.08] bg-gradient-to-r from-[#1C1D20]/55 via-[#141518]/90 to-[#1C1D20]/55">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(96,165,250,0.07),transparent_65%)]" />
        <div className="relative mx-auto grid max-w-7xl divide-y divide-white/[0.08] px-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-10">
          {[
            {
              number: "01",
              question: "What I do",
              answer: "Turn data and AI into practical, user-focused solutions.",
            },
            {
              number: "02",
              question: "What I explore",
              answer: "Data analytics, machine learning, and thoughtful software engineering.",
            },
            {
              number: "03",
              question: "What I believe",
              answer: "Technology matters most when it solves real problems for people.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="group py-8 md:px-8 md:py-10 first:md:pl-0 last:md:pr-0"
            >
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-semibold tracking-[0.22em] text-blue-300/65">
                  {item.number}
                </span>
                <span className="h-px flex-1 bg-white/[0.09] transition-colors duration-300 group-hover:bg-blue-300/40" />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 group-hover:text-blue-200">
                {item.question}
              </p>
              <p className="mt-3 max-w-sm text-base leading-7 text-white/75 transition-colors duration-300 group-hover:text-white">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What I Do - 3D Cards */}
<section className="mx-auto max-w-7xl px-6 py-24 md:px-10">

  <div className="mb-12 max-w-2xl">
    <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-blue-300">
      What I do
    </p>

    <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
      Turning ideas into
      <span className="text-blue-300"> intelligent solutions.</span>
    </h2>

    <p className="mt-5 text-base leading-7 text-white/50">
      I work across data analytics, artificial intelligence, and
      software development to build practical, technology-driven solutions.
    </p>
  </div>

  <div className="grid gap-6 md:grid-cols-3">

    {[
      {
        number: "01",
        title: "Data Analytics",
        description:
          "Transforming raw data into meaningful insights through data cleaning, exploratory analysis, visualization, and interactive dashboards.",
        skills: ["Python", "SQL", "Excel", "Power BI", "Pandas", "NumPy", "DAX", "Power Query", "Tableau"],
        icon: Sparkles,
      },
      {
        number: "02",
        title: "AI & Machine Learning",
        description:
          "Developing intelligent applications using machine learning, computer vision, and natural language processing to extract value from complex data.",
        skills: ["Scikit-learn", "PyTorch", "TensorFlow", "Hugging Face", "OpenCV", "spaCy", "LangChain", "RAG", "FAISS", "FastAPI"],
        icon: BrainCircuit,
      },
      {
        number: "03",
        title: "Software Engineering",
        description:
          "Building web applications that bring data and AI capabilities into practical workflows through thoughtful interfaces and backend development.",
        skills: ["Django", "Django REST", "React", "Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "REST APIs", "Git & GitHub", "Docker"],
        icon: Code2,
      },
    ].map((card, index) => {
      const Icon = card.icon;

      return (
        <motion.div
          key={card.number}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            delay: index * 0.12,
          }}
          whileHover={{
            y: -8,
            rotateX: 4,
            rotateY: index === 1 ? 0 : index === 0 ? 3 : -3,
            scale: 1.015,
          }}
          style={{
            transformPerspective: 1000,
            transformStyle: "preserve-3d",
          }}
          className="group relative rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#141518] to-[#141518] p-7 transition-colors duration-500 hover:border-blue-300/30 md:p-8"
        >
          {/* Soft hover glow */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-blue-400/[0.03] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative">

            <div className="mb-10 flex items-center justify-between">
              <span className="text-xs tracking-[0.2em] text-white/30">
                {card.number}
              </span>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-blue-200 transition-all duration-300 group-hover:border-blue-300/30 group-hover:bg-blue-300/10 group-hover:shadow-[0_0_25px_rgba(147,197,253,0.08)]">
                <Icon className="h-5 w-5" />
              </div>
            </div>

            <h3 className="text-xl font-semibold tracking-tight text-white md:text-2xl">
              {card.title}
            </h3>

            <p className="mt-4 min-h-[120px] text-sm leading-7 text-white/50">
              {card.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {card.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-white/55"
                >
                  {skill}
                </span>
              ))}
            </div>

          </div>
        </motion.div>
      );
    })}

  </div>
</section>


{/* Professional Experience — animated timeline */}
<section
  id="experience"
  className="relative mx-auto max-w-7xl overflow-hidden px-6 py-24 md:px-10"
>
  <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-orange-400/[0.05] blur-3xl" />
  <div className="pointer-events-none absolute right-0 bottom-10 h-72 w-72 rounded-full bg-blue-400/[0.04] blur-3xl" />

  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.65 }}
    className="relative mb-14 max-w-3xl"
  >
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
      Experience
    </p>
    <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
      Work that shaped
      <span className="text-blue-300"> how I build.</span>
    </h2>
    <p className="mt-5 max-w-2xl text-base leading-7 text-white/50">
      A timeline of the roles, practical experience, and technical work that
      continue to shape my approach to data, software, and problem-solving.
    </p>
  </motion.div>

  <div className="relative">
    <motion.div
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
      style={{ transformOrigin: "top" }}
      className="absolute bottom-6 left-[15px] top-6 w-px bg-gradient-to-b from-orange-300/70 via-orange-300/20 to-transparent md:left-[23px]"
    />

    <div className="space-y-5">
      {[
        {
          number: "01",
          role: "Trainee – Data Analyst",
          company: "Aosta India Private Limited",
          location: "Coimbatore, India",
          period: "Jun 2026 – Nov 2026",
          certificate: "/certificates/aosta-trainee-data-analyst.jpg",
          certificateTitle: "Aosta India — Trainee Data Analyst",
          linkedinPost: "https://www.linkedin.com/in/hari-prakash-k-55b3b0282/overlay/Position/3075999955/treasury/?profileId=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY", // Add the LinkedIn post URL for this role
          description:
            "Contributed to data-driven development and analytical workflows by working with Python programming, OCR and NLP techniques, and AI integration. Gained practical exposure to chatbot development and frontend and backend technologies, supporting the development of intelligent applications and digital solutions. Strengthened technical problem-solving skills while gaining hands-on experience in data processing, application development, and AI-powered systems.",
          tags: ["Python Programming", "OCR & NLP", "AI Integration", "Chatbot Development", "Frontend & Backend Development"],
        },
        {
          number: "02",
          role: "Intern - Data Analyst",
          company: "Aosta India Private Limited",
          location: "Coimbatore, India",
          period: "12 May 2025 – 06 Jun 2025",
          certificate: "/certificates/aosta-data-analyst.jpg",
          certificateTitle: "Aosta India — Data Analyst",
          linkedinPost: "https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_internshipexperience-dataanalyst-medicalchatbot-activity-7338545712747450369-FTiZ?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY", // Add the LinkedIn post URL for this role
          description:
            "Analyzed hospital and pharmacy datasets to generate meaningful operational insights and develop interactive Power BI dashboards. Implemented Power BI Q&A capabilities for natural-language data exploration and contributed to an AI-powered healthcare chatbot using Python, BERT, and OCR. Applied data analysis and visualization techniques to transform healthcare data into structured, accessible, and actionable information.",
          tags: ["Power BI", "Data Analysis", "Healthcare AI", "Data Visualization"],
        },
        {
          number: "03",
          role: "Digital Campaign Analyst",
          company: "PEN India Private Limited",
          location: "Chennai, India",
          period: "22 Mar 2024 – 22 Apr 2024",
          certificate: "/certificates/pen-india-campaign-analyst.jpg",
          certificateTitle: "PEN India — Digital Campaign Analyst",
          linkedinPost: "https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_internshipexperience-campaignanalytics-learningbydoing-activity-7317909004716777476-Q7rR?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY", // Add the LinkedIn post URL for this role
          description:
            "Supported data-driven digital campaign strategies by analyzing campaign performance, tracking engagement metrics, and identifying optimization opportunities. Utilized Excel VBA and Python scripting to automate repetitive analytical tasks and streamline campaign reporting. Applied performance optimization techniques to improve campaign effectiveness, contributing to a reported 35% increase in user engagement while exploring AI-driven approaches to campaign analysis.",
          tags: ["Campaign Analytics", "Excel VBA", "Performance Optimization", "Agentic AI", "Python Scripting"],
        },
        {
          number: "04",
          role: "Intern - Power BI",
          company: "Amypo Private Limited",
          location: "Coimbatore, India",
          period: "Dates not specified",
          certificate: "/certificates/amypo-power-bi-intern.jpg",
          certificateTitle: "Amypo — Power BI Intern",
          linkedinPost: "https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_digitaltransformation-businessintelligence-activity-7310671372001701891-yzx9?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY", // Add the LinkedIn post URL for this role
          description:
            "Worked with Power BI to transform raw datasets into meaningful visual insights through data analysis and dashboard development. Designed structured visual reports to present key information clearly and support data-driven decision-making. Gained practical experience in business intelligence, data visualization, and creating interactive dashboards that make complex information easier to understand.",
          tags: ["Power BI", "Data Analysis", "Dashboard Development"],
        },
      ].map((item, index) => (
        <motion.article
          key={item.number}
          initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="group relative pl-11 md:pl-16"
        >
          <span className="absolute left-[9px] top-8 z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-orange-300/70 bg-[#141518] shadow-[0_0_18px_rgba(255,95,0,0.18)] md:left-[17px]">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-300" />
          </span>

          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#1C1D20]/90 to-[#141518]/90 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-orange-300/25 hover:shadow-[0_18px_60px_rgba(0,0,0,0.2)] md:p-8">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-400/[0.035] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[10px] font-semibold tracking-[0.22em] text-orange-300/70">
                  EXPERIENCE / {item.number}
                </span>
                <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-white/50">
                  {item.period}
                </span>
              </div>

              <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-white md:text-2xl">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-orange-200/90">
                    {item.company}
                    {item.location ? <span className="text-white/35"> · {item.location}</span> : null}
                  </p>
                </div>
                <span className="hidden text-4xl font-light tracking-tight text-white/[0.06] md:block">
                  {item.number}
                </span>
              </div>

              <p className="mt-5 max-w-4xl text-sm leading-7 text-white/55 md:text-[15px]">
                {item.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-white/55 transition-colors duration-300 group-hover:border-orange-300/15 group-hover:text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/35">
                  Verified credential
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {item.linkedinPost && (
                    <motion.a
                      href={item.linkedinPost}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="group/linkedin inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-sky-300/[0.06] px-4 py-2.5 text-xs font-medium text-sky-100/90 transition-colors hover:border-sky-200/60 hover:bg-sky-300/[0.12]"
                    >
                      <FaLinkedin className="h-4 w-4 transition-transform duration-300 group-hover/linkedin:scale-110" />
                      <span>View LinkedIn post</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/linkedin:-translate-y-0.5 group-hover/linkedin:translate-x-0.5" />
                    </motion.a>
                  )}
                  <motion.button
                    type="button"
                    onClick={() => setSelectedCertificate({ src: item.certificate, title: item.certificateTitle })}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.97 }}
                    className="group/cert relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-orange-300/25 bg-orange-300/[0.07] px-4 py-2.5 text-xs font-medium text-orange-100 transition-colors hover:border-orange-200/60 hover:bg-orange-300/[0.13]"
                  >
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-orange-200/[0.12] to-transparent transition-transform duration-700 group-hover/cert:translate-x-full" />
                    <Award className="relative h-4 w-4 transition-transform duration-500 group-hover/cert:rotate-12 group-hover/cert:scale-110" />
                    <span className="relative">View Certificate</span>
                    <ArrowUpRight className="relative h-3.5 w-3.5 transition-transform group-hover/cert:-translate-y-0.5 group-hover/cert:translate-x-0.5" />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  </div>
</section>

{/* Certificate reveal lightbox */}
<AnimatePresence>
  {selectedCertificate && (
    <motion.div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#07080b]/90 p-4 backdrop-blur-xl md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedCertificate(null)}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={selectedCertificate.title}
        className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-orange-200/20 bg-[#121316] p-4 shadow-[0_0_90px_rgba(255,140,60,0.12)] md:p-6"
        initial={{ opacity: 0, scale: 0.86, y: 28, rotateX: 7 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        transition={{ type: "spring", stiffness: 170, damping: 22 }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-orange-300/70">Credential unlocked</p>
            <h3 className="mt-1 text-sm font-medium text-white/90 md:text-base">{selectedCertificate.title}</h3>
          </div>
          <button
            type="button"
            onClick={() => setSelectedCertificate(null)}
            aria-label="Close certificate"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition hover:border-orange-200/40 hover:text-white"
          >
            <span className="text-xl leading-none">×</span>
          </button>
        </div>
        <div className="relative mx-auto flex min-h-[260px] max-h-[75vh] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-2 md:p-4">
          <motion.div
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-transparent via-orange-200/[0.06] to-transparent"
            initial={{ y: "-100%" }}
            animate={{ y: "100%" }}
            transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.2 }}
          />
          <Image
            src={selectedCertificate.src}
            alt={selectedCertificate.title}
            width={1600}
            height={1100}
            className="relative z-0 max-h-[70vh] w-auto max-w-full object-contain"
            priority
          />
        </div>
        <p className="mt-3 text-center text-[10px] tracking-wide text-white/35">Click outside the certificate or press close to return to experience</p>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>


{/* What I Explore — animated exploration timeline */}
<section id="explore" className="relative mx-auto max-w-7xl overflow-hidden px-6 py-24 md:px-10">
  <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-blue-400/[0.04] blur-3xl" />

  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.35 }}
    transition={{ duration: 0.65 }}
    className="relative mb-14 max-w-2xl"
  >
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
      What I explore
    </p>
    <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
      Curiosity that moves
      <span className="text-blue-300"> beyond the code.</span>
    </h2>
    <p className="mt-5 max-w-xl text-base leading-7 text-white/50">
      I keep exploring the ideas, methods, and technologies that turn complex
      problems into useful experiences.
    </p>
  </motion.div>

  <div className="relative">
    <motion.div
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.15, ease: "easeInOut" }}
      style={{ transformOrigin: "top" }}
      className="absolute bottom-5 left-[15px] top-5 w-px bg-gradient-to-b from-blue-300/70 via-blue-300/20 to-transparent md:left-[23px]"
    />

    <div className="space-y-4">
      {[
        {
          number: "01",
          title: "AI Agents & Orchestration",
          subtitle: "Designing tool-using, multi-step AI workflows",
          description:
            "Exploring how LLM-powered agents plan tasks, call tools and APIs, maintain workflow state, and coordinate steps to complete useful tasks with appropriate human oversight.",
          tags: ["Tool calling", "LangGraph", "MCP", "Workflow orchestration"],
        },
        {
          number: "02",
          title: "RAG & Knowledge Systems",
          subtitle: "Connecting language models to reliable knowledge",
          description:
            "Building an understanding of document ingestion, chunking, embeddings, and retrieval strategies that provide relevant context to LLMs and help produce grounded, source-aware responses.",
          tags: ["Embeddings", "Vector search", "Hybrid retrieval", "FAISS"],
        },
        {
          number: "03",
          title: "LLM Evaluation & Reliability",
          subtitle: "Measuring quality, safety, and consistency",
          description:
            "Exploring ways to evaluate AI applications with test datasets, retrieval and response quality checks, hallucination analysis, guardrails, and traces to identify failures and improve reliability.",
          tags: ["LLM evaluation", "Guardrails", "Tracing", "Human review"],
        },
        {
          number: "04",
          title: "AI Deployment & Cloud Engineering",
          subtitle: "Serving AI features beyond the prototype",
          description:
            "Learning to package and expose AI capabilities through APIs, containerize applications, automate build and deployment workflows, and deploy services to cloud environments with attention to scalability and monitoring.",
          tags: ["FastAPI", "Docker", "CI/CD", "Cloud deployment"],
        },
      ].map((item, index) => (
        <motion.div
          key={item.number}
          initial={{ opacity: 0, x: index % 2 === 0 ? 36 : -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.7,
            delay: index * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group relative grid gap-5 rounded-2xl border border-white/[0.07] bg-[#1C1D20]/45 py-6 pl-11 pr-5 transition-all duration-500 hover:border-blue-300/25 hover:bg-[#141518]/80 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-10 md:py-8 md:pl-16 md:pr-8"
        >
          <div className="absolute left-[9px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-blue-300/60 bg-[#141518] transition-all duration-300 group-hover:border-blue-200 group-hover:bg-blue-300/20 md:left-[17px]">
            <motion.span
              initial={{ scale: 0.5, opacity: 0.35 }}
              whileInView={{ scale: [0.75, 1.2, 0.9], opacity: [0.4, 1, 0.65] }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.12 + 0.25 }}
              className="h-1.5 w-1.5 rounded-full bg-blue-200"
            />
          </div>

          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-blue-300/60">
                {item.number}
              </span>
              <span className="h-px w-8 bg-white/10 transition-all duration-300 group-hover:w-12 group-hover:bg-blue-300/40" />
            </div>
            <h3 className="text-xl font-semibold tracking-tight text-white md:text-2xl">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-white/40">{item.subtitle}</p>
          </div>

          <div>
            <p className="text-sm leading-7 text-white/55 transition-colors duration-300 group-hover:text-white/70">
              {item.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-[11px] text-white/45 transition-colors duration-300 group-hover:border-blue-300/20 group-hover:text-blue-100/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>


{/* What I Believe — principles behind the work */}
<section id="beliefs" className="relative mx-auto max-w-7xl overflow-hidden px-6 py-24 md:px-10">
  <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-blue-300/[0.035] blur-3xl" />

  <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65 }}
      className="lg:sticky lg:top-28 lg:self-start"
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
        What I believe
      </p>
      <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
        Technology is
        <span className="text-blue-300"> only as good</span>
        <br className="hidden md:block" />
        as the difference it makes.
      </h2>
      <p className="mt-6 max-w-md text-base leading-7 text-white/50">
        The principles I try to bring into every project—from the first question
        to the final implementation.
      </p>
    </motion.div>

    <div className="space-y-4">
      {[
        {
          number: "01",
          title: "Solve the right problem",
          description:
            "A useful solution starts with understanding the people, context, and problem—not with choosing the newest technology.",
        },
        {
          number: "02",
          title: "Keep people in the loop",
          description:
            "AI should support human judgment. Clear feedback, meaningful oversight, and responsible design matter as much as automation.",
        },
        {
          number: "03",
          title: "Build, learn, improve",
          description:
            "Progress comes from turning ideas into working systems, testing assumptions, learning from failures, and refining the result.",
        },
      ].map((item, index) => (
        <motion.div
          key={item.number}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: index * 0.13 }}
          className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition-all duration-500 hover:border-blue-300/25 hover:bg-[#141518]/70 md:p-8"
        >
          <div className="mb-5 flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.22em] text-blue-300/60">
              {item.number}
            </span>
            <span className="h-px w-10 bg-white/10 transition-all duration-500 group-hover:w-16 group-hover:bg-blue-300/50" />
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-white md:text-2xl">
            {item.title}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-7 text-white/50 transition-colors duration-300 group-hover:text-white/70">
            {item.description}
          </p>
        </motion.div>
      ))}
    </div>
  </div>
</section>


{/* Professional Highlights */}
<section className="relative mx-auto max-w-7xl px-6 py-16 md:px-10">
  <div className="mb-7 flex items-center justify-between">
    <p className="text-[10px] uppercase tracking-[0.26em] text-white/35">Milestones / proof of work</p>
    <span className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-white/25 sm:flex">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" /> In progress
    </span>
  </div>

  <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
    {[
      { value: "04+", label: "Projects Built", note: "From idea to implementation", accent: "#59d9d0", code: "BUILD" },
      { value: "03+", label: "Internship Roles", note: "Learning through real teams", accent: "#8da5ff", code: "EXPERIENCE" },
      { value: "01", label: "Research Publication", note: "Research made tangible", accent: "#f2b96f", code: "RESEARCH" },
      { value: "05+", label: "Awards & Recognition", note: "Milestones earned", accent: "#c5a0ff", code: "RECOGNITION" },
    ].map((item, index) => (
      <motion.article
        key={item.label}
        initial={{ opacity: 0, y: 32, rotateX: 10, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, delay: index * 0.12, ease: [0.2, 0.75, 0.2, 1] }}
        whileHover={{ y: -8, rotateX: -2, scale: 1.015 }}
        className="group relative min-h-[190px] overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#141518] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.24)] sm:min-h-[220px] sm:p-6"
        style={{ transformPerspective: 900 }}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full blur-[55px]"
          style={{ background: item.accent }}
          animate={{ opacity: [0.07, 0.17, 0.09], scale: [0.9, 1.18, 0.96], x: [0, -8, 0] }}
          transition={{ duration: 6 + index, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-px w-1/2"
          style={{ background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)` }}
          animate={{ x: ["-110%", "220%"] }}
          transition={{ duration: 4.8 + index * 0.5, repeat: Infinity, ease: "linear", delay: index * 0.45 }}
        />

        <div className="relative flex items-start justify-between">
          <span className="rounded-full border px-2.5 py-1 font-mono text-[9px] tracking-[0.18em]"
            style={{ borderColor: `${item.accent}35`, color: `${item.accent}b8`, background: `${item.accent}0b` }}>
            {item.code}
          </span>
          <span className="font-mono text-[10px] text-white/25">0{index + 1} / 04</span>
        </div>

        <div className="relative mt-5 flex items-end justify-between gap-2">
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.25 + index * 0.12 }}
            className="text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl"
            style={{ textShadow: `0 0 28px ${item.accent}20` }}
          >
            {item.value}
          </motion.p>
          <div className="mb-2 flex h-8 items-end gap-1 opacity-65">
            {[0, 1, 2, 3, 4].map((bar) => (
              <motion.span
                key={bar}
                className="w-[3px] rounded-full"
                style={{ background: item.accent }}
                animate={{ height: [7 + bar * 2, 13 + ((bar + index) % 3) * 5, 8 + bar] }}
                transition={{ duration: 1.2 + bar * 0.15, repeat: Infinity, repeatType: "mirror", ease: "easeInOut", delay: bar * 0.08 }}
              />
            ))}
          </div>
        </div>

        <p className="relative mt-2 text-sm font-medium text-white/75 sm:text-[15px]">{item.label}</p>
        <p className="relative mt-1.5 text-[10px] leading-5 text-white/35 sm:text-xs">{item.note}</p>

        <div className="relative mt-4 h-[2px] overflow-hidden rounded-full bg-white/[0.06]">
          <motion.span
            className="block h-full rounded-full"
            style={{ background: item.accent, boxShadow: `0 0 12px ${item.accent}90` }}
            initial={{ width: "0%" }}
            whileInView={{ width: `${[86, 72, 58, 92][index]}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4 + index * 0.12, ease: [0.22, 0.7, 0.2, 1] }}
          />
        </div>

        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 right-4 h-2 w-2 rounded-full"
          style={{ background: item.accent, boxShadow: `0 0 14px ${item.accent}` }}
          animate={{ opacity: [0.35, 1, 0.35], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2.4 + index * 0.3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.article>
    ))}
  </div>
</section>


{/* Projects */}
      <section id="work" className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">Selected work / 04</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              Ideas into <span className="text-white/35">reality.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-white/45">
            A closer look at the systems I build, the problems I explore, and the tools behind them.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const isOpen = openProject === index;
            const accents = ["#53d9d0", "#8b9cff", "#f4b76b", "#c99cff"];
            const accent = accents[index];

            return (
              <motion.article
                key={project.number}
                layout
                initial={{ opacity: 0, y: 34, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.65, delay: index * 0.09, ease: [0.22, 0.7, 0.2, 1] }}
                whileHover={{ y: -7 }}
                className="group relative"
              >
                <div
                  className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#141518] shadow-[0_25px_80px_rgba(0,0,0,0.28)] transition-colors duration-500 group-hover:border-white/[0.17]"
                >
                  {/* Animated ambient glow */}
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full blur-[80px]"
                    style={{ background: accent, opacity: isOpen ? 0.22 : 0.12 }}
                    animate={{ x: [0, -18, 8, 0], y: [0, 14, -10, 0], scale: [1, 1.12, 0.96, 1] }}
                    transition={{ duration: 9 + index, repeat: Infinity, ease: "easeInOut" }}
                  />

                  <div className="relative p-5 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] tracking-[0.22em] text-white/35">
                        PROJECT / {project.number}
                      </span>
                      <span
                        className="rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.14em]"
                        style={{ borderColor: `${accent}45`, color: accent, background: `${accent}0d` }}
                      >
                        {project.category}
                      </span>
                    </div>

                    {/* Project artwork */}
                    <div className="relative mt-5 flex h-[220px] items-center justify-center overflow-hidden rounded-[20px] border border-white/[0.07] bg-[#141518] sm:h-[250px]">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-40"
                        style={{
                          backgroundImage: `radial-gradient(circle at 50% 50%, ${accent}22, transparent 55%), linear-gradient(${accent}0a 1px, transparent 1px), linear-gradient(90deg, ${accent}0a 1px, transparent 1px)`,
                          backgroundSize: "auto, 32px 32px, 32px 32px",
                        }}
                      />

                      <motion.div
                        aria-hidden="true"
                        className="absolute h-[170px] w-[170px] rounded-full border"
                        style={{ borderColor: `${accent}30` }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 32 + index * 5, repeat: Infinity, ease: "linear" }}
                      >
                        <span
                          className="absolute left-1/2 top-[-5px] h-2.5 w-2.5 -translate-x-1/2 rounded-full"
                          style={{ background: accent, boxShadow: `0 0 20px ${accent}` }}
                        />
                      </motion.div>

                      <motion.div
                        aria-hidden="true"
                        className="absolute h-[132px] w-[132px] rounded-full border"
                        style={{ borderColor: `${accent}25` }}
                        animate={{ rotate: -360 }}
                        transition={{ duration: 24 + index * 4, repeat: Infinity, ease: "linear" }}
                      >
                        <span
                          className="absolute bottom-4 right-[-4px] h-2 w-2 rounded-full"
                          style={{ background: `${accent}bb`, boxShadow: `0 0 16px ${accent}` }}
                        />
                      </motion.div>

                      <motion.div
                        className="relative z-[1] flex h-[94px] w-[94px] items-center justify-center rounded-[28px] border backdrop-blur-xl"
                        style={{
                          borderColor: `${accent}55`,
                          background: `linear-gradient(145deg, ${accent}25, rgba(8,11,18,0.92))`,
                          boxShadow: `0 0 55px ${accent}20, inset 0 1px 0 ${accent}25`,
                        }}
                        animate={{ y: [0, -9, 0], rotate: [0, 2, 0, -2, 0] }}
                        transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <Icon className="h-10 w-10" style={{ color: accent }} strokeWidth={1.25} />
                      </motion.div>

                      <span className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.18em] text-white/30">
                        {["OCR / NLP PIPELINE", "INVENTORY SYSTEM", "TIME SERIES MODEL", "PREDICTIVE MODEL"][index]}
                      </span>
                      <span className="absolute right-4 top-4 flex items-center gap-2 text-[10px] text-white/35">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: accent }} />
                        {isOpen ? "DETAIL VIEW" : "INTERACTIVE"}
                      </span>
                    </div>

                    <div className="mt-6 flex items-end justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                          {project.name}
                        </h3>
                        <p className="mt-2 max-w-md text-sm leading-6 text-white/50">
                          {project.description}
                        </p>
                      </div>
                      <motion.button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenProject(isOpen ? null : index)}
                        whileTap={{ scale: 0.92 }}
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ type: "spring", stiffness: 220, damping: 18 }}
                        className="mb-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-2xl text-white transition hover:border-white/30 hover:bg-white/[0.09]"
                        style={{ color: isOpen ? accent : undefined }}
                        aria-label={`${isOpen ? "Hide" : "Show"} details for ${project.name}`}
                      >
                        +
                      </motion.button>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 text-[10px] text-white/55"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[10px] text-white/35">
                          +{project.tags.length - 4} stack
                        </span>
                      )}
                    </div>

                    {isOpen && (
                      <motion.div
                        layout
                        initial={{ opacity: 0, height: 0, y: 12 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        transition={{ duration: 0.42, ease: [0.22, 0.7, 0.2, 1] }}
                        className="mt-6 overflow-hidden"
                      >
                        <div className="border-t border-white/[0.09] pt-6">
                          <div className="grid gap-6 sm:grid-cols-[1fr_0.9fr]">
                            <div>
                              <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: accent }}>
                                Behind the build
                              </p>
                              <p className="mt-3 text-sm leading-7 text-white/65">{project.details}</p>
                              <ul className="mt-4 space-y-2">
                                {project.features.map((feature) => (
                                  <li key={feature} className="flex gap-2 text-xs leading-5 text-white/55">
                                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full" style={{ background: accent }} />
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: accent }}>
                                Technology stack
                              </p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-lg border px-2.5 py-1.5 text-[10px]"
                                    style={{ borderColor: `${accent}35`, color: `${accent}cc`, background: `${accent}0b` }}
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between px-2 text-[10px] uppercase tracking-[0.18em] text-white/30">
                  <span>{project.name}</span>
                  <span>{isOpen ? "Details expanded" : "Explore project ↗"}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Achievements & Recognition */}
<section id="achievements" className="relative z-10 overflow-hidden border-y border-white/[0.07] bg-[#141518]">
  <div className="pointer-events-none absolute inset-0 opacity-40">
    <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-cyan-400/[0.06] blur-[110px]" />
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:56px_56px]" />
  </div>

  <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-28">
    <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">Beyond the build</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
          Milestones <span className="text-white/35">& recognition.</span>
        </h2>
      </div>
      <p className="max-w-sm text-sm leading-7 text-white/45">
        Every milestone has a story. Select one to revisit the moment, the recognition, and the work behind it.
      </p>
    </div>

    {(() => {
      const milestones = [
        {
          index: "01",
          title: "Top Scorer · 2023–2026 Batch",
          subtitle: "Liberal Arts Trailblazer Award",
          description: "Recognized as the Top Scorer of the 2023–2026 batch at Kumaraguru College of Liberal Arts and Science.",
          story: "A milestone built from years of consistency, discipline, and a belief that learning is a lifelong journey. Receiving the Liberal Arts Trailblazer Award and being recognized as the batch’s top scorer means more than an award—it reflects every late night, every challenge, and every small step taken with purpose. I’m deeply grateful to my parents, professors, mentors, friends, and Kumaraguru for supporting and shaping this journey. I see this not as a destination, but as the beginning of an even greater one.",
          image: "/achievements/top-scorer-milestone.jpg",
          imageAlt: "Hari receiving the Liberal Arts Trailblazer Award and celebrating the top scorer recognition",
          detail: "ACADEMIC EXCELLENCE · TOP SCORER",
          icon: GraduationCap,
          accent: "#FF8A42",
          link: "https://lnkd.in/p/gpcypx-y",
        },
        {
          index: "02",
          title: "Research Publication",
          subtitle: "VSITNGP 2026",
          description: "Published my research paper on handwritten prescription understanding in the Shanlax International Journal of Arts, Science and Humanities as part of the DRNGPVSIT2026 international research conference.",
          story: "A meaningful milestone in my research journey: my paper, “An End-to-End Pipeline for Handwritten Prescription Understanding: OCR–NLP Integration and Error Propagation Analysis,” was published in the Shanlax International Journal of Arts, Science and Humanities (Vol. 13, Special Issue 2, January 2026). The work explores an end-to-end approach to understanding handwritten prescriptions by integrating OCR and NLP and examining error propagation across the pipeline. The publication was part of the Two Day International Research Conference (DRNGPVSIT2026) on “Digital Innovation and Transformation with Emerging Trends for Sustainable Development,” organized by Dr. N.G.P. Arts and Science College in collaboration with Vidyalankar School of Information Technology. This achievement encourages me to continue turning research questions into practical, responsible technology.",
          image: "/achievements/VSITNGP.jpg",
          imageAlt: "Shanlax journal certificate of publication for Hari Prakash K",
          detail: "RESEARCH · PUBLICATION",
          icon: BookOpen,
          accent: "#FF8A42",
          link: "https://lnkd.in/p/gi9Aqyxw",
        },
        {
          index: "03",
          title: "Best Project · SmartRx",
          subtitle: "Project Expo 2026",
          description: "Recognized as Best Project for SmartRx, an AI-powered prescription intelligence system, at Project Expo 2026.",
          story: "SmartRx addresses the challenges of handwritten prescriptions by combining computer vision, OCR, and NLP to digitize prescription information into structured medical records. The project was recognized as Best Project at Project Expo 2026, organized by the School of Data Science at Kumaraguru College of Liberal Arts and Science.",
          image: "/achievements/BP-1.jpg",
          imageAlt: "SmartRx project expo Best Project recognition",
          detail: "SMART HEALTHCARE · BEST PROJECT",
          icon: Trophy,
          accent: "#FF8A42",
          link: "https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_artificialintelligence-machinelearning-healthcareai-ugcPost-7438522871653552128-dyoh/?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY",
        },
        {
          index: "04",
          title: "3rd Place · Paper Presentation",
          subtitle: "Karpagam Academy of Higher Education",
          description: "Secured 3rd place with teammate Nakshathra for our paper, “Cloud-Based Real-Time Adversarial Image Shield,” themed “AI-Powered Defense in the Digital Era.”",
          story: "Our research explored a cloud-based, real-time shield designed to defend images against adversarial attacks and support more secure, trustworthy AI systems. We were honored with an award, certificates of achievement, and a ₹500 cash prize. I’m grateful to our faculty advisors Dr. Sindhana Devi M and RK Kavitha for their guidance, and to my teammate Nakshathra for the collaboration. This experience motivates us to continue exploring impactful work at the intersection of AI and cybersecurity.",
          image: "/achievements/3rd-Place-1.jpg",
          imageAlt: "Third-place paper presentation recognition at Karpagam Academy",
          detail: "AI CYBERSECURITY · 3RD PLACE",
          icon: Award,
          accent: "#FF8A42",
          link: "https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_ai-cybersecurity-adversarialai-ugcPost-7376295215483011072-dxc9/?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY",
        },
        {
          index: "05",
          title: "Academic Excellence",
          subtitle: "Scholarship & Mahatma Gandhi Award",
          description: "Recognized through an academic excellence scholarship and the Mahatma Gandhi Award.",
          story: "These recognitions represent consistent effort, discipline, and the support of people who encouraged my academic journey. I value them as motivation to stay curious and keep contributing.",
          image: "/achievements/mahatma-gandhi-1.jpg",
          imageAlt: "Academic excellence scholarship or award photograph",
          detail: "ACADEMICS · RECOGNITION",
          icon: Sparkles,
          accent: "#FF8A42",
          link: "https://lnkd.in/p/gTtvK9ad",
        },
        {
  index: "06",
  title: "Mahatma Gandhi Merit Scholarship",
  subtitle: "Second-time recipient · 2025–2026",
  description:
    "Received the Mahatma Gandhi Merit Scholarship for the second time, in recognition of academic performance during the 2025–2026 academic year.",
  story:
    "Receiving this scholarship for the second time is a deeply meaningful reminder that consistency, perseverance, and continuous learning matter. I am grateful to Kumaraguru Institutions and to my family, professors, mentors, and friends for their support. This recognition motivates me to keep learning, building, and contributing with purpose.",
  image: "/achievements/mahatma-gandhi-merit-second.jpg",
  imageAlt:
    "Hari receiving the Mahatma Gandhi Merit Scholarship for the second time",
  detail: "SCHOLARSHIP · SECOND AWARD",
  icon: Award,
  accent: "#FF8A42",
  link: "https://lnkd.in/p/gyMnn5tU",
},
        {
          index: "07",
          title: "Winner · Internal Hackathon 2026",
          subtitle: "Team Lead · CrowdCast AI",
          description: "Led the winning team at the Internal Hackathon 2026 with CrowdCast AI, an AI-powered event attendance prediction and planning platform.",
          story: "As Team Lead, I guided the team in designing and building CrowdCast AI, an event intelligence platform that predicts whether an event is likely to achieve high attendance. The model considers event type, promotion score, historical attendance, guest influence, and competing events. It provides attendance probability, model confidence, budget allocation insights, and feature impact analysis to help organizers plan smarter, optimize promotions, reduce risk, and improve event engagement. Proud of my team’s collaboration, creativity, and execution under the hackathon timeline.",
          image: "/achievements/IH-1.jpg",
          imageAlt: "CrowdCast AI winning team at Internal Hackathon 2026",
          detail: "AI EVENT INTELLIGENCE · HACKATHON WINNER",
          icon: Trophy,
          accent: "#FF8A42",
          link: "https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_hackathon-winner-ai-ugcPost-7438519071609962496-5_xe/?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY",
        },
      ];

      const entrance = [
        { opacity: 0, y: 48, rotateX: 13, scale: 0.94 },
        { opacity: 0, x: -54, rotateY: -13, scale: 0.96 },
        { opacity: 0, scale: 0.72, rotate: -7, y: 22 },
        { opacity: 0, y: 44, filter: "blur(12px)" },
        { opacity: 0, x: 54, rotateY: 13, scale: 0.96 },
        { opacity: 0, y: 38, scale: 0.95, rotateX: 8 },
        { opacity: 0, x: 42, scale: 0.94, rotateY: -10 },
      ];
      const hoverMotion = [
        { y: -8, rotateX: -2, scale: 1.015 },
        { y: -8, rotateY: 3, scale: 1.015 },
        { y: -8, rotate: 1.5, scale: 1.02 },
        { y: -8, scale: 1.015, filter: "blur(0px)" },
        { y: -8, rotateY: -3, scale: 1.015 },
        { y: -8, rotateX: -1.5, scale: 1.015 },
        { y: -8, rotateY: 2, scale: 1.02 },
      ];

      return (
        <div className="grid gap-5 md:grid-cols-2">
          {milestones.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.index}
                type="button"
                onClick={() => { setSelectedAchievement(index); setTopScorerCurtainOpen(false); setTopScorerImage(null); }}
                initial={entrance[index]}
                whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: index === 2 ? 0.9 : 0.72,
                  delay: index * 0.09,
                  type: index === 2 ? "spring" : "tween",
                  stiffness: 120,
                  damping: 18,
                  ease: [0.22, 0.7, 0.2, 1],
                }}
                whileHover={hoverMotion[index]}
                whileTap={{ scale: 0.985 }}
                style={{ transformPerspective: 1000, transformOrigin: index % 2 === 0 ? "left center" : "right center" }}
                className="group relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-4 text-left transition-colors duration-500 hover:border-white/[0.18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 sm:p-5"
              >
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-[65px]"
                  style={{ background: item.accent }}
                  animate={{
                    opacity: index === 0 ? [0.05, 0.17, 0.05] : [0.04, 0.11, 0.06],
                    scale: index === 2 ? [0.75, 1.2, 0.9] : [0.9, 1.12, 0.95],
                    x: index === 1 ? [0, -12, 0] : [0, 0, 0],
                  }}
                  transition={{ duration: 6 + index, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="relative grid gap-5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:items-center">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] border border-white/[0.09] bg-[#141518]">
                    <Image
                      src={item.image ?? "/achievements/top-scorer-milestone.jpg"}
                      alt={item.imageAlt ?? "Achievement photograph"}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 42vw, 360px"
                      className={`object-cover transition duration-700 ${index === 0 ? "group-hover:scale-[1.08] group-hover:rotate-[1deg]" : "group-hover:scale-[1.06]"}`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141518]/55 via-transparent to-[#141518]/10" />
                    <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#141518]/35 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-white/70 backdrop-blur-md">
                      MOMENT / {item.index}
                    </span>
                    <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#141518]/40 text-white backdrop-blur-md transition group-hover:scale-110 group-hover:bg-white/15">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="relative py-1">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-white/30">RECOGNITION / {item.index}</span>
                      <Icon className="h-5 w-5 shrink-0" style={{ color: item.accent }} strokeWidth={1.5} />
                    </div>
                    <p className="mt-5 text-[10px] uppercase tracking-[0.2em]" style={{ color: `${item.accent}b8` }}>{item.detail}</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{item.title}</h3>
                    <p className="mt-1 text-sm font-medium text-white/65">{item.subtitle}</p>
                    <p className="mt-3 text-xs leading-6 text-white/45">{item.description}</p>
                    <div className="mt-5 flex items-center gap-2 text-[10px] uppercase tracking-[0.16em]" style={{ color: item.accent }}>
                      View milestone <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-px w-1/3"
                  style={{ background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)` }}
                  animate={{ x: index === 2 ? ["-120%", "360%"] : ["-120%", "360%"] }}
                  transition={{ duration: 5.5 + index * 0.4, repeat: Infinity, ease: "linear", delay: index * 0.5 }}
                />
              </motion.button>
            );
          })}
        </div>
      );
    })()}
  </div>

  {mounted && selectedAchievement !== null && (() => {
    const milestones = [
      {
        index: "01", title: "Top Scorer · 2023–2026 Batch", subtitle: "Liberal Arts Trailblazer Award",
        story: "A milestone that reflects years of consistency, discipline, and the belief that learning is a lifelong journey. I am deeply honored to receive the Liberal Arts Trailblazer Award and be recognized as the Top Scorer of the 2023–2026 batch at Kumaraguru College of Liberal Arts and Science with a prestigious credit score. This recognition is more than an award—it is a reminder that every late night, every challenge, every moment of self-doubt, and every small step taken with consistency eventually adds up to something meaningful. I owe this achievement to the unwavering support of my parents, professors, mentors, and friends, who have believed in me and encouraged me throughout this journey. I am grateful to Kumaraguru for fostering an environment that inspires students to learn, grow, and strive for excellence. While this milestone is special, I see it not as the destination but as the beginning of an even greater journey. There is still so much to learn, build, and contribute.",
        image: "/achievements/top-scorer-milestone.jpg", accent: "#FF8A42", detail: "ACADEMIC EXCELLENCE · TOP SCORER", link: "https://lnkd.in/p/gpcypx-y"
      },
      {
        index: "02", title: "Research Publication", subtitle: "VSITNGP 2026",
        story: "A meaningful milestone in my research journey: my paper, “An End-to-End Pipeline for Handwritten Prescription Understanding: OCR–NLP Integration and Error Propagation Analysis,” was published in the Shanlax International Journal of Arts, Science and Humanities (Vol. 13, Special Issue 2, January 2026). The work explores an end-to-end approach to understanding handwritten prescriptions by integrating OCR and NLP and examining error propagation across the pipeline. The publication was part of the Two Day International Research Conference (DRNGPVSIT2026) on “Digital Innovation and Transformation with Emerging Trends for Sustainable Development,” organized by Dr. N.G.P. Arts and Science College in collaboration with Vidyalankar School of Information Technology. This achievement encourages me to continue turning research questions into practical, responsible technology.",
        image: "/achievements/VSITNGP.jpg", accent: "#FF8A42", detail: "RESEARCH · PUBLICATION",
        link: "https://lnkd.in/p/gi9Aqyxw"
      },
      {
        index: "03", title: "Best Project · SmartRx", subtitle: "Project Expo 2026",
        story: "SmartRx is an AI-powered prescription intelligence system designed to transform handwritten prescriptions into structured digital medical records. It combines image preprocessing, OCR, and NLP to identify medical information, with capabilities for health risk insights, pharmacy availability, health analytics, and an AI health assistant. A key research focus is examining error propagation between OCR and NLP stages to improve the reliability of interpretation. SmartRx was recognized as Best Project at Project Expo 2026, organized by the School of Data Science at Kumaraguru College of Liberal Arts and Science.",
        image: "/achievements/BP-1.jpg", accent: "#FF8A42", detail: "SMART HEALTHCARE · BEST PROJECT", link: "https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_artificialintelligence-machinelearning-healthcareai-ugcPost-7438522871653552128-dyoh/?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY"
      },
      {
        index: "04", title: "3rd Place · Paper Presentation", subtitle: "Karpagam Academy of Higher Education",
        story: "Along with my teammate Nakshathra, I secured third place in the Paper Presentation Competition at Karpagam Academy of Higher Education. Our paper, “Cloud-Based Real-Time Adversarial Image Shield,” focused on a cloud-based, real-time defense against adversarial image attacks, under the theme “AI-Powered Defense in the Digital Era.” We received an award, certificates of achievement, and a ₹500 cash prize. My heartfelt thanks to faculty advisors Dr. Sindhana Devi M and RK Kavitha for their continued guidance, to the organizers for the platform, and to Nakshathra for the teamwork. This recognition encourages us to pursue deeper research in AI and cybersecurity.",
        image: "/achievements/3rd-Place-1.jpg", accent: "#FF8A42", detail: "AI CYBERSECURITY · 3RD PLACE", link: "https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_ai-cybersecurity-adversarialai-ugcPost-7376295215483011072-dxc9/?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY"
      },
      {
        index: "05", title: "Academic Excellence", subtitle: "Mahatma Gandhi Scholarship 2023-2024",
        story: "These recognitions represent consistent effort, discipline, and the support of people who encouraged my academic journey. I value them as motivation to stay curious and keep contributing.",
        image: "/achievements/mahatma-gandhi-1.jpg", accent: "#FF8A42", detail: "ACADEMICS · RECOGNITION", link: "https://lnkd.in/p/gTtvK9ad"
      },
      {
  index: "06",
  title: "Mahatma Gandhi Merit Scholarship",
  subtitle: "Second-time recipient · 2025–2026",
  description:
    "Received the Mahatma Gandhi Merit Scholarship for the second time, in recognition of academic performance during the 2025–2026 academic year.",
  story:
    "Receiving this scholarship for the second time is a deeply meaningful reminder that consistency, perseverance, and continuous learning matter. I am grateful to Kumaraguru Institutions and to my family, professors, mentors, and friends for their support. This recognition motivates me to keep learning, building, and contributing with purpose.",
  image: "/achievements/mahatma-gandhi-merit-second.jpg",
  imageAlt:
    "Hari receiving the Mahatma Gandhi Merit Scholarship for the second time",
  detail: "SCHOLARSHIP · SECOND AWARD",
  icon: Award,
  accent: "#FF8A42",
  link: "https://lnkd.in/p/gyMnn5tU",
},
        {
          index: "07",
          title: "Winner · Internal Hackathon 2026",
          subtitle: "Team Lead · CrowdCast AI",
          story: "As Team Lead, I guided the team in designing and building CrowdCast AI, an event intelligence platform that predicts whether an event is likely to achieve high attendance. The model considers event type, promotion score, historical attendance, guest influence, and competing events. It provides attendance probability, model confidence, budget allocation insights, and feature impact analysis to help organizers plan smarter, optimize promotions, reduce risk, and improve event engagement. Proud of my team’s collaboration, creativity, and execution under the hackathon timeline.",
          image: "/achievements/IH-1.jpg",
          accent: "#FF8A42",
          detail: "AI EVENT INTELLIGENCE · HACKATHON WINNER",
          link: "https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_hackathon-winner-ai-ugcPost-7438519071609962496-5_xe/?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY"
        },
    ];
    const item = milestones[selectedAchievement];
    if (!item) return null;
    const close = () => {
      setSelectedAchievement(null);
      setTopScorerCurtainOpen(false);
      setTopScorerImage(null);
    };

    if (selectedAchievement === 0) {
      const photos = [
        { src: "/achievements/top-scorer-milestone.jpg", alt: "Hari receiving the Liberal Arts Trailblazer Award at the top scorer ceremony", caption: "The award ceremony" },
        { src: "/achievements/top-scorer-portrait.jpg", alt: "Hari holding the award and certificate after the top scorer recognition", caption: "A moment to remember" },
      ];
      return (
        createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#141518]/90 p-3 backdrop-blur-xl sm:p-6 overscroll-none" role="dialog" aria-modal="true" aria-label="Top scorer milestone" onClick={close}>
          <motion.div initial={{ opacity: 0, y: 26, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.38 }} onClick={(event) => event.stopPropagation()} className="relative h-[94dvh] max-h-[94dvh] w-full max-w-6xl overflow-hidden rounded-[28px] border border-red-200/15 bg-[#141518] shadow-[0_35px_140px_rgba(0,0,0,0.8)]">
            <div className="h-full overflow-y-auto overscroll-contain">
              <div className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-[#141518]/90 px-5 py-4 backdrop-blur-xl sm:px-8">
                <div><p className="font-mono text-[9px] tracking-[0.25em] text-red-200/65">MILESTONE / 01</p><h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">{item.title}</h3></div>
                <button type="button" aria-label="Close milestone" onClick={close} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xl text-white/75 transition hover:bg-white/10">×</button>
              </div>

              <div className="relative min-h-[460px] overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(125,12,35,0.18),transparent_68%)] sm:min-h-[580px]">
                <div className={`relative z-10 mx-auto grid max-w-5xl gap-5 px-5 py-8 transition-opacity duration-500 sm:px-8 sm:py-10 md:grid-cols-2 ${topScorerCurtainOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}>
                  {photos.map((photo, index) => (
                    <motion.button key={photo.src} type="button" onClick={() => setTopScorerImage(index)} initial={{ opacity: 0, y: 42, scale: 0.94 }} animate={topScorerCurtainOpen ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 42, scale: 0.94 }} transition={{ duration: 0.75, delay: topScorerCurtainOpen ? 0.65 + index * 0.75 : 0, ease: [0.22, 0.7, 0.2, 1] }} className="group relative overflow-hidden rounded-2xl border border-red-100/10 bg-[#141518]/30 text-left">
                      <div className="relative h-[310px] sm:h-[390px]"><Image src={photo.src ?? "/achievements/top-scorer-milestone.jpg"} alt={photo.alt ?? "Achievement photograph"} fill sizes="(max-width: 768px) 90vw, 45vw" className="object-contain transition-transform duration-700 group-hover:scale-[1.025]"/></div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141518]/90 to-transparent px-4 pb-4 pt-14"><p className="font-mono text-[9px] tracking-[0.2em] text-red-100/65">PHOTOGRAPH / 0{index + 1}</p><p className="mt-1 text-sm text-white/85">{photo.caption}</p><p className="mt-1 text-[10px] text-white/40">Click to view full image</p></div>
                    </motion.button>
                  ))}
                </div>

                <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-20 flex transition-opacity duration-500 ${topScorerCurtainOpen ? "opacity-0 delay-[1000ms]" : "opacity-100"}`}>
                  <motion.div initial={false} animate={topScorerCurtainOpen ? { x: "-103%" } : { x: "0%" }} transition={{ duration: 1.55, ease: [0.72, 0, 0.18, 1] }} className="relative h-full w-1/2 border-r border-red-100/20 bg-[repeating-linear-gradient(90deg,#141518_0px,#141518_18px,#5A6068_34px,#1C1D20_52px,#141518_70px)] shadow-[inset_-28px_0_45px_rgba(0,0,0,0.55)]"><div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-red-100/20 to-transparent"/><div className="absolute inset-5 rounded-l-xl border border-red-100/10"/></motion.div>
                  <motion.div initial={false} animate={topScorerCurtainOpen ? { x: "103%" } : { x: "0%" }} transition={{ duration: 1.55, ease: [0.72, 0, 0.18, 1] }} className="relative h-full w-1/2 border-l border-red-100/20 bg-[repeating-linear-gradient(90deg,#141518_0px,#1C1D20_18px,#5A6068_34px,#141518_52px,#141518_70px)] shadow-[inset_28px_0_45px_rgba(0,0,0,0.55)]"><div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-red-100/20 to-transparent"/><div className="absolute inset-5 rounded-r-xl border border-red-100/10"/></motion.div>
                </div>
                {!topScorerCurtainOpen && <button type="button" aria-label="Open the red curtain" onClick={() => setTopScorerCurtainOpen(true)} className="absolute inset-0 z-30 flex cursor-pointer items-center justify-center bg-[#141518]/5"><span className="rounded-full border border-red-100/40 bg-[#141518]/90 px-7 py-3 text-[10px] uppercase tracking-[0.22em] text-red-50 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm transition hover:bg-[#141518]">Touch to reveal</span></button>}
              </div>

              <div className="border-t border-white/10 px-5 py-8 sm:px-8 sm:py-10">
                <p className="font-mono text-[10px] tracking-[0.2em] text-red-200/70">LIBERAL ARTS TRAILBLAZER AWARD</p>
                <p className="mt-4 max-w-4xl text-sm leading-7 text-white/65">{item.story}</p>
                <a href={item.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full border border-red-200/25 bg-red-950/25 px-5 py-3 text-xs text-red-50/85 transition hover:border-red-100/60 hover:bg-red-900/35">View LinkedIn post <ArrowUpRight className="h-4 w-4 shrink-0"/></a>
              </div>
            </div>
            {topScorerImage !== null && <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#141518]/95 p-3 sm:p-8" onClick={() => setTopScorerImage(null)}><button type="button" aria-label="Close full image" onClick={() => setTopScorerImage(null)} className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141518]/50 text-2xl text-white">×</button><motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="relative h-[88vh] w-full max-w-6xl" onClick={(event) => event.stopPropagation()}><Image src={photos[topScorerImage]?.src ?? "/achievements/top-scorer-milestone.jpg"} alt={photos[topScorerImage]?.alt ?? "Top scorer award photograph"} fill sizes="100vw" className="object-contain"/></motion.div></div>}
          </motion.div>
        </div>,
        document.body
        )
      );
    }

    // Milestone 02 — Research Publication: a dedicated deep-blue and cyan journal reveal.
    if (selectedAchievement === 1) {
      return createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#141518]/90 p-3 backdrop-blur-xl sm:p-6 overscroll-none"
          role="dialog"
          aria-modal="true"
          aria-label="Research publication milestone"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4 }}
            onClick={(event) => event.stopPropagation()}
            className="relative h-[94dvh] max-h-[94dvh] w-full max-w-6xl overflow-hidden rounded-[28px] border border-cyan-200/20 bg-[#141518] shadow-[0_35px_140px_rgba(0,0,0,0.8)]"
          >
            <div className="h-full overflow-y-auto overscroll-contain">
              <div className="sticky top-0 z-40 flex items-center justify-between border-b border-cyan-100/10 bg-[#141518]/90 px-5 py-4 backdrop-blur-xl sm:px-8">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.25em] text-cyan-200/65">
                    MILESTONE / 02 · RESEARCH
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/45">{item.subtitle}</p>
                </div>
                <button
                  type="button"
                  aria-label="Close milestone"
                  onClick={close}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xl text-white/75 transition hover:bg-white/10"
                >
                  ×
                </button>
              </div>

              <div className="relative min-h-[500px] overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.15),transparent_68%)] sm:min-h-[680px]">
                <motion.button
                  type="button"
                  onClick={() => setTopScorerImage(0)}
                  initial={{ opacity: 0, y: 38, scale: 0.94 }}
                  animate={
                    topScorerCurtainOpen
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 38, scale: 0.94 }
                  }
                  transition={{
                    duration: 0.85,
                    delay: topScorerCurtainOpen ? 0.9 : 0,
                    ease: [0.22, 0.7, 0.2, 1],
                  }}
                  className={`relative z-10 mx-auto block w-full max-w-4xl px-4 py-7 text-left sm:px-8 sm:py-10 ${
                    topScorerCurtainOpen
                      ? "pointer-events-auto"
                      : "pointer-events-none"
                  }`}
                >
                  <div className="group relative overflow-hidden rounded-2xl border border-cyan-100/15 bg-[#141518]/30 shadow-[0_25px_80px_rgba(0,0,0,0.45)]">
                    <div className="relative h-[390px] sm:h-[560px]">
                      <Image
                        src="/achievements/VSITNGP.jpg"
                        alt="Publication certificate from Shanlax Journals for Hari Prakash K"
                        fill
                        sizes="(max-width: 768px) 94vw, 80vw"
                        className="object-contain transition-transform duration-700 group-hover:scale-[1.015]"
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141518]/90 to-transparent px-5 pb-5 pt-16">
                      <p className="font-mono text-[9px] tracking-[0.2em] text-cyan-100/70">
                        JOURNAL PUBLICATION · JANUARY 2026
                      </p>
                      <p className="mt-2 text-sm text-white/85">
                        Published research on OCR–NLP integration for handwritten prescription understanding
                      </p>
                      <p className="mt-1 text-[10px] text-white/40">
                        Touch the certificate to view it full size
                      </p>
                    </div>
                  </div>
                </motion.button>

                {/* Deep ocean-blue satin curtains with cyan edge highlights */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-20 flex overflow-hidden transition-opacity duration-500 ${
                    topScorerCurtainOpen
                      ? "opacity-0 delay-[1100ms]"
                      : "opacity-100"
                  }`}
                >
                  <motion.div
                    initial={false}
                    animate={
                      topScorerCurtainOpen
                        ? { x: "-105%", rotateY: 16 }
                        : { x: "0%", rotateY: 0 }
                    }
                    transition={{ duration: 1.8, ease: [0.76, 0, 0.18, 1] }}
                    className="relative h-full w-1/2 origin-left border-r border-cyan-100/25 bg-[repeating-linear-gradient(90deg,#03111e_0px,#06314b_18px,#1C1D20_34px,#06405b_50px,#03111e_70px)] shadow-[inset_-32px_0_55px_rgba(0,0,0,0.65)]"
                  >
                    <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-cyan-100/25 via-sky-200/10 to-transparent" />
                    <div className="absolute inset-y-0 left-[24%] w-px bg-gradient-to-b from-transparent via-cyan-100/20 to-transparent" />
                    <div className="absolute inset-y-0 left-[52%] w-px bg-gradient-to-b from-transparent via-[#141518]/40 to-transparent" />
                    <div className="absolute inset-y-0 left-[76%] w-px bg-gradient-to-b from-transparent via-cyan-100/15 to-transparent" />
                    <div className="absolute inset-5 rounded-l-xl border border-cyan-100/15" />
                    <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent" />
                  </motion.div>

                  <motion.div
                    initial={false}
                    animate={
                      topScorerCurtainOpen
                        ? { x: "105%", rotateY: -16 }
                        : { x: "0%", rotateY: 0 }
                    }
                    transition={{ duration: 1.8, ease: [0.76, 0, 0.18, 1] }}
                    className="relative h-full w-1/2 origin-right border-l border-cyan-100/25 bg-[repeating-linear-gradient(90deg,#03111e_0px,#06405b_18px,#1C1D20_34px,#06314b_50px,#03111e_70px)] shadow-[inset_32px_0_55px_rgba(0,0,0,0.65)]"
                  >
                    <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-cyan-100/25 via-sky-200/10 to-transparent" />
                    <div className="absolute inset-y-0 right-[24%] w-px bg-gradient-to-b from-transparent via-cyan-100/20 to-transparent" />
                    <div className="absolute inset-y-0 right-[52%] w-px bg-gradient-to-b from-transparent via-[#141518]/40 to-transparent" />
                    <div className="absolute inset-y-0 right-[76%] w-px bg-gradient-to-b from-transparent via-cyan-100/15 to-transparent" />
                    <div className="absolute inset-5 rounded-r-xl border border-cyan-100/15" />
                    <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent" />
                  </motion.div>
                </div>

                {!topScorerCurtainOpen && (
                  <button
                    type="button"
                    aria-label="Open the research publication curtain"
                    onClick={() => setTopScorerCurtainOpen(true)}
                    className="absolute inset-0 z-30 flex cursor-pointer items-center justify-center bg-[#141518]/5"
                  >
                    <span className="rounded-full border border-cyan-100/40 bg-[#141518]/90 px-7 py-3 text-[10px] uppercase tracking-[0.22em] text-cyan-50 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm transition hover:bg-[#1C1D20]">
                      Touch to reveal
                    </span>
                  </button>
                )}
              </div>

              <div className="border-t border-cyan-100/10 px-5 py-8 sm:px-8 sm:py-10">
                <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-200/70">
                  {item.detail}
                </p>
                <p className="mt-4 max-w-4xl text-sm leading-7 text-white/65">
                  {item.story}
                </p>
                <div className="mt-6 rounded-2xl border border-cyan-100/10 bg-cyan-950/20 p-5">
                  <p className="font-mono text-[9px] tracking-[0.2em] text-cyan-100/55">
                    PUBLICATION DETAILS
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    <span className="text-white/85">Journal:</span> Shanlax International Journal of Arts, Science and Humanities
                    <br />
                    <span className="text-white/85">Issue:</span> Volume 13 · Special Issue 2 · January 2026
                    <br />
                    <span className="text-white/85">Conference:</span> DRNGPVSIT2026 · Digital Innovation and Transformation with Emerging Trends for Sustainable Development
                  </p>
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-100/25 bg-cyan-950/25 px-5 py-3 text-xs text-cyan-50/90 transition hover:border-cyan-100/60 hover:bg-cyan-900/35"
                  >
                    View LinkedIn post <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                )}
              </div>
            </div>

            {topScorerImage !== null && (
              <div
                className="fixed inset-0 z-[120] flex items-center justify-center bg-[#141518]/95 p-3 sm:p-8"
                onClick={() => setTopScorerImage(null)}
              >
                <button
                  type="button"
                  aria-label="Close full certificate"
                  onClick={() => setTopScorerImage(null)}
                  className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141518]/50 text-2xl text-white"
                >
                  ×
                </button>
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative h-[88vh] w-full max-w-6xl"
                  onClick={(event) => event.stopPropagation()}
                >
                  <Image
                    src="/achievements/VSITNGP.jpg"
                    alt="Full publication certificate"
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </div>
            )}
          </motion.div>
        </div>,
        document.body
      );
    }


    // Milestone 03 — SmartRx Best Project: a distinct amber stage-curtain reveal.
    if (selectedAchievement === 2) {
      const projectPhotos = [
        { src: "/achievements/BP-1.jpg", alt: "SmartRx Best Project recognition at Project Expo 2026", caption: "Best Project · Project Expo 2026" },
        { src: "/achievements/BP-2.jpg", alt: "SmartRx project display and presentation at Project Expo 2026", caption: "SmartRx · AI Prescription Intelligence System" },
      ];
      return createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#141518]/90 p-3 backdrop-blur-xl sm:p-6 overscroll-none"
          role="dialog"
          aria-modal="true"
          aria-label="SmartRx Best Project milestone"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4 }}
            onClick={(event) => event.stopPropagation()}
            className="relative h-[94dvh] max-h-[94dvh] w-full max-w-6xl overflow-hidden rounded-[28px] border border-amber-200/20 bg-[#141518] shadow-[0_35px_140px_rgba(0,0,0,0.8)]"
          >
            <div className="h-full overflow-y-auto overscroll-contain">
              <div className="sticky top-0 z-40 flex items-center justify-between border-b border-amber-100/10 bg-[#141518]/90 px-5 py-4 backdrop-blur-xl sm:px-8">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.25em] text-amber-200/65">
                    MILESTONE / 03 · PROJECT EXPO
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/45">{item.subtitle}</p>
                </div>
                <button
                  type="button"
                  aria-label="Close milestone"
                  onClick={close}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xl text-white/75 transition hover:bg-white/10"
                >
                  ×
                </button>
              </div>

              <div className="relative min-h-[560px] overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.16),transparent_68%)] sm:min-h-[760px]">
                <div className="relative z-10 mx-auto grid w-full max-w-5xl gap-5 px-4 py-8 sm:grid-cols-2 sm:px-8 sm:py-12">
                  {projectPhotos.map((photo, index) => (
                    <motion.button
                      key={photo.src}
                      type="button"
                      onClick={() => setTopScorerImage(index)}
                      initial={{ opacity: 0, y: 42, scale: 0.94 }}
                      animate={
                        topScorerCurtainOpen
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 42, scale: 0.94 }
                      }
                      transition={{
                        duration: 0.8,
                        delay: topScorerCurtainOpen ? 0.75 + index * 0.18 : 0,
                        ease: [0.22, 0.7, 0.2, 1],
                      }}
                      className={`group relative block w-full overflow-hidden rounded-2xl border border-amber-100/20 bg-[#141518]/35 text-left shadow-[0_25px_80px_rgba(0,0,0,0.5)] ${
                        topScorerCurtainOpen
                          ? "pointer-events-auto"
                          : "pointer-events-none"
                      }`}
                    >
                      <div className="relative h-[330px] sm:h-[470px]">
                        <Image
                          src={photo.src ?? "/achievements/3rd-Place-1.jpg"}
                          alt={photo.alt ?? "Paper presentation photograph"}
                          fill
                          sizes="(max-width: 768px) 94vw, 45vw"
                          className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="border-t border-amber-100/10 bg-[#141518]/60 px-4 py-4">
                        <p className="font-mono text-[9px] tracking-[0.16em] text-amber-100/70">
                          {index === 0 ? "PROJECT RECOGNITION" : "EXPO PRESENTATION"}
                        </p>
                        <p className="mt-2 text-sm text-white/85">{photo.caption}</p>
                        <p className="mt-1 text-[10px] text-white/40">Select to view full size</p>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Amber velvet stage curtains with a gold-lit center split */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-20 flex overflow-hidden transition-opacity duration-500 ${
                    topScorerCurtainOpen ? "opacity-0 delay-[1050ms]" : "opacity-100"
                  }`}
                >
                  <motion.div
                    initial={false}
                    animate={
                      topScorerCurtainOpen
                        ? { x: "-105%", rotateY: 14, skewY: -2 }
                        : { x: "0%", rotateY: 0, skewY: 0 }
                    }
                    transition={{ duration: 1.75, ease: [0.76, 0, 0.18, 1] }}
                    className="relative h-full w-1/2 origin-left border-r border-amber-100/30 bg-[repeating-linear-gradient(90deg,#230d05_0px,#141518_16px,#141518_31px,#542006_48px,#260e05_68px)] shadow-[inset_-35px_0_60px_rgba(0,0,0,0.7)]"
                  >
                    <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-amber-100/30 via-orange-200/10 to-transparent" />
                    <div className="absolute inset-y-0 left-[25%] w-px bg-gradient-to-b from-transparent via-amber-100/20 to-transparent" />
                    <div className="absolute inset-y-0 left-[50%] w-px bg-gradient-to-b from-transparent via-[#141518]/45 to-transparent" />
                    <div className="absolute inset-y-0 left-[75%] w-px bg-gradient-to-b from-transparent via-amber-100/15 to-transparent" />
                    <div className="absolute inset-5 rounded-l-xl border border-amber-100/15" />
                    <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-transparent via-amber-200/55 to-transparent" />
                  </motion.div>
                  <motion.div
                    initial={false}
                    animate={
                      topScorerCurtainOpen
                        ? { x: "105%", rotateY: -14, skewY: 2 }
                        : { x: "0%", rotateY: 0, skewY: 0 }
                    }
                    transition={{ duration: 1.75, ease: [0.76, 0, 0.18, 1] }}
                    className="relative h-full w-1/2 origin-right border-l border-amber-100/30 bg-[repeating-linear-gradient(90deg,#260e05_0px,#542006_18px,#141518_34px,#141518_51px,#230d05_70px)] shadow-[inset_35px_0_60px_rgba(0,0,0,0.7)]"
                  >
                    <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-amber-100/30 via-orange-200/10 to-transparent" />
                    <div className="absolute inset-y-0 right-[25%] w-px bg-gradient-to-b from-transparent via-amber-100/20 to-transparent" />
                    <div className="absolute inset-y-0 right-[50%] w-px bg-gradient-to-b from-transparent via-[#141518]/45 to-transparent" />
                    <div className="absolute inset-y-0 right-[75%] w-px bg-gradient-to-b from-transparent via-amber-100/15 to-transparent" />
                    <div className="absolute inset-5 rounded-r-xl border border-amber-100/15" />
                    <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-transparent via-amber-200/55 to-transparent" />
                  </motion.div>
                </div>

                {!topScorerCurtainOpen && (
                  <button
                    type="button"
                    aria-label="Open the SmartRx project curtain"
                    onClick={() => setTopScorerCurtainOpen(true)}
                    className="absolute inset-0 z-30 flex cursor-pointer items-center justify-center bg-[#141518]/5"
                  >
                    <span className="rounded-full border border-amber-100/45 bg-[#141518]/90 px-7 py-3 text-[10px] uppercase tracking-[0.22em] text-amber-50 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm transition hover:bg-[#141518]">
                      Reveal SmartRx
                    </span>
                  </button>
                )}
              </div>

              <div className="border-t border-amber-100/10 px-5 py-8 sm:px-8 sm:py-10">
                <p className="font-mono text-[10px] tracking-[0.2em] text-amber-200/70">
                  {item.detail}
                </p>
                <p className="mt-4 max-w-4xl text-sm leading-7 text-white/65">
                  {item.story}
                </p>
                <div className="mt-6 rounded-2xl border border-amber-100/10 bg-amber-950/20 p-5">
                  <p className="font-mono text-[9px] tracking-[0.2em] text-amber-100/55">
                    SMART RX · KEY CAPABILITIES
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    OCR-based prescription digitization · NLP medical entity extraction · health risk insights · pharmacy availability · health analytics · AI health assistant
                  </p>
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-100/25 bg-amber-950/25 px-5 py-3 text-xs text-amber-50/90 transition hover:border-amber-100/60 hover:bg-amber-900/35"
                  >
                    View LinkedIn post <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                )}
              </div>
            </div>

            {topScorerImage !== null && (
              <div
                className="fixed inset-0 z-[120] flex items-center justify-center bg-[#141518]/95 p-3 sm:p-8"
                onClick={() => setTopScorerImage(null)}
              >
                <button
                  type="button"
                  aria-label="Close full project image"
                  onClick={() => setTopScorerImage(null)}
                  className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141518]/50 text-2xl text-white"
                >
                  ×
                </button>
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative h-[88vh] w-full max-w-6xl"
                  onClick={(event) => event.stopPropagation()}
                >
                  <Image
                    src={projectPhotos[topScorerImage]?.src ?? "/achievements/BP-1.jpg"}
                    alt={projectPhotos[topScorerImage]?.alt ?? "SmartRx project photograph"}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </div>
            )}
          </motion.div>
        </div>,
        document.body
      );
    }


    // Milestone 04 — Paper Presentation: a distinct emerald-and-violet prism curtain.
    if (selectedAchievement === 3) {
      const presentationPhotos = [
        { src: "/achievements/3rd-Place-1.jpg", alt: "Third-place award and certificate from Karpagam Academy", caption: "Third Place · Paper Presentation" },
        { src: "/achievements/3rd-place-2.jpg", alt: "Hari and teammate Nakshathra at the paper presentation event", caption: "Research Team · Hari Prakash K and Nakshathra" },
        { src: "/achievements/3rd-Place-3.jpg", alt: "Cloud-Based Real-Time Adversarial Image Shield presentation", caption: "Cloud-Based Real-Time Adversarial Image Shield" },
      ];
      return createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#141518]/90 p-3 backdrop-blur-xl sm:p-6 overscroll-none"
          role="dialog"
          aria-modal="true"
          aria-label="Third-place paper presentation milestone"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4 }}
            onClick={(event) => event.stopPropagation()}
            className="relative h-[94dvh] max-h-[94dvh] w-full max-w-6xl overflow-hidden rounded-[28px] border border-emerald-200/20 bg-[#141518] shadow-[0_35px_140px_rgba(0,0,0,0.8)]"
          >
            <div className="h-full overflow-y-auto overscroll-contain">
              <div className="sticky top-0 z-40 flex items-center justify-between border-b border-emerald-100/10 bg-[#141518]/90 px-5 py-4 backdrop-blur-xl sm:px-8">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.25em] text-emerald-200/65">
                    MILESTONE / 04 · RESEARCH PRESENTATION
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/45">{item.subtitle}</p>
                </div>
                <button
                  type="button"
                  aria-label="Close milestone"
                  onClick={close}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xl text-white/75 transition hover:bg-white/10"
                >
                  ×
                </button>
              </div>

              <div className="relative min-h-[680px] overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.14),transparent_65%)] sm:min-h-[820px]">
                <div className="relative z-10 mx-auto grid w-full max-w-5xl gap-5 px-4 py-8 sm:grid-cols-2 sm:px-8 sm:py-12">
                  {presentationPhotos.map((photo, index) => (
                    <motion.button
                      key={photo.src}
                      type="button"
                      onClick={() => setTopScorerImage(index)}
                      initial={{ opacity: 0, y: 38, scale: 0.94 }}
                      animate={
                        topScorerCurtainOpen
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 38, scale: 0.94 }
                      }
                      transition={{
                        duration: 0.75,
                        delay: topScorerCurtainOpen ? 0.7 + index * 0.16 : 0,
                        ease: [0.22, 0.7, 0.2, 1],
                      }}
                      className={`group relative block w-full overflow-hidden rounded-2xl border border-emerald-100/20 bg-[#141518]/35 text-left shadow-[0_25px_80px_rgba(0,0,0,0.5)] ${
                        topScorerCurtainOpen ? "pointer-events-auto" : "pointer-events-none"
                      }`}
                    >
                      <div className="relative h-[300px] sm:h-[390px]">
                        <Image
                          src={photo.src ?? "/achievements/IH-1.jpg"}
                          alt={photo.alt ?? "Hackathon photograph"}
                          fill
                          sizes="(max-width: 768px) 94vw, 45vw"
                          className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="border-t border-emerald-100/10 bg-[#141518]/60 px-4 py-4">
                        <p className="font-mono text-[9px] tracking-[0.16em] text-emerald-100/70">
                          {index === 0 ? "AWARD & CERTIFICATE" : index === 1 ? "TEAM & EVENT" : "RESEARCH PAPER"}
                        </p>
                        <p className="mt-2 text-sm text-white/85">{photo.caption}</p>
                        <p className="mt-1 text-[10px] text-white/40">Select to view full size</p>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Prism-fold curtains: emerald outer panels and violet inner folds */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-20 flex overflow-hidden transition-opacity duration-500 ${
                    topScorerCurtainOpen ? "opacity-0 delay-[1000ms]" : "opacity-100"
                  }`}
                >
                  <motion.div
                    initial={false}
                    animate={
                      topScorerCurtainOpen
                        ? { x: "-106%", rotateY: 18, skewY: -3 }
                        : { x: "0%", rotateY: 0, skewY: 0 }
                    }
                    transition={{ duration: 1.7, ease: [0.76, 0, 0.18, 1] }}
                    className="relative h-full w-1/2 origin-left border-r border-emerald-100/30 bg-[repeating-linear-gradient(90deg,#061c18_0px,#141518_15px,#1C1D20_29px,#33204d_43px,#102d27_58px,#061c18_72px)] shadow-[inset_-35px_0_60px_rgba(0,0,0,0.75)]"
                  >
                    <div className="absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-emerald-100/30 via-violet-200/10 to-transparent" />
                    <div className="absolute inset-y-0 left-[24%] w-px bg-gradient-to-b from-transparent via-emerald-100/20 to-transparent" />
                    <div className="absolute inset-y-0 left-[50%] w-px bg-gradient-to-b from-transparent via-[#141518]/50 to-transparent" />
                    <div className="absolute inset-y-0 left-[76%] w-px bg-gradient-to-b from-transparent via-violet-100/20 to-transparent" />
                    <div className="absolute inset-5 rounded-l-xl border border-emerald-100/15" />
                    <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-transparent via-emerald-200/55 to-transparent" />
                  </motion.div>
                  <motion.div
                    initial={false}
                    animate={
                      topScorerCurtainOpen
                        ? { x: "106%", rotateY: -18, skewY: 3 }
                        : { x: "0%", rotateY: 0, skewY: 0 }
                    }
                    transition={{ duration: 1.7, ease: [0.76, 0, 0.18, 1] }}
                    className="relative h-full w-1/2 origin-right border-l border-violet-100/30 bg-[repeating-linear-gradient(90deg,#061c18_0px,#102d27_16px,#33204d_30px,#1C1D20_44px,#141518_58px,#061c18_72px)] shadow-[inset_35px_0_60px_rgba(0,0,0,0.75)]"
                  >
                    <div className="absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-violet-100/30 via-emerald-200/10 to-transparent" />
                    <div className="absolute inset-y-0 right-[24%] w-px bg-gradient-to-b from-transparent via-violet-100/20 to-transparent" />
                    <div className="absolute inset-y-0 right-[50%] w-px bg-gradient-to-b from-transparent via-[#141518]/50 to-transparent" />
                    <div className="absolute inset-y-0 right-[76%] w-px bg-gradient-to-b from-transparent via-emerald-100/20 to-transparent" />
                    <div className="absolute inset-5 rounded-r-xl border border-violet-100/15" />
                    <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-transparent via-violet-200/55 to-transparent" />
                  </motion.div>
                </div>

                {!topScorerCurtainOpen && (
                  <button
                    type="button"
                    aria-label="Reveal the paper presentation milestone"
                    onClick={() => setTopScorerCurtainOpen(true)}
                    className="absolute inset-0 z-30 flex cursor-pointer items-center justify-center bg-[#141518]/5"
                  >
                    <span className="rounded-full border border-emerald-100/45 bg-[#141518]/90 px-7 py-3 text-[10px] uppercase tracking-[0.22em] text-emerald-50 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm transition hover:bg-[#1C1D20]">
                      Reveal the achievement
                    </span>
                  </button>
                )}
              </div>

              <div className="border-t border-emerald-100/10 px-5 py-8 sm:px-8 sm:py-10">
                <p className="font-mono text-[10px] tracking-[0.2em] text-emerald-200/70">
                  {item.detail}
                </p>
                <p className="mt-4 max-w-4xl text-sm leading-7 text-white/65">
                  {item.story}
                </p>
                <div className="mt-6 rounded-2xl border border-emerald-100/10 bg-emerald-950/20 p-5">
                  <p className="font-mono text-[9px] tracking-[0.2em] text-emerald-100/55">
                    RESEARCH & RECOGNITION
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Paper: Cloud-Based Real-Time Adversarial Image Shield
                    <br />
                    Theme: AI-Powered Defense in the Digital Era
                    <br />
                    Recognition: 3rd place · Award · Certificates · ₹500 cash prize
                    <br />
                    Team: Hari Prakash K and Nakshathra
                  </p>
                </div>
                <div className="mt-6 space-y-2 text-sm text-white/55">
                  <p>
                    Faculty guidance:{" "}
                    <a href="https://www.linkedin.com/in/dr-sindhana-devi-m-a53695202/" target="_blank" rel="noreferrer" className="text-emerald-200/85 underline decoration-emerald-200/30 underline-offset-4 hover:text-emerald-100">
                      Dr Sindhana Devi M
                    </a>
                    {" "}and{" "}
                    <a href="https://www.linkedin.com/in/rk-kavitha-60810725/" target="_blank" rel="noreferrer" className="text-emerald-200/85 underline decoration-emerald-200/30 underline-offset-4 hover:text-emerald-100">
                      RK Kavitha
                    </a>
                  </p>
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-100/25 bg-emerald-950/25 px-5 py-3 text-xs text-emerald-50/90 transition hover:border-emerald-100/60 hover:bg-emerald-900/35"
                  >
                    View LinkedIn post <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                )}
              </div>
            </div>

            {topScorerImage !== null && (
              <div
                className="fixed inset-0 z-[120] flex items-center justify-center bg-[#141518]/95 p-3 sm:p-8"
                onClick={() => setTopScorerImage(null)}
              >
                <button
                  type="button"
                  aria-label="Close full presentation image"
                  onClick={() => setTopScorerImage(null)}
                  className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141518]/50 text-2xl text-white"
                >
                  ×
                </button>
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative h-[88vh] w-full max-w-6xl"
                  onClick={(event) => event.stopPropagation()}
                >
                  <Image
                    src={presentationPhotos[topScorerImage]?.src ?? "/achievements/3rd-Place-1.jpg"}
                    alt={presentationPhotos[topScorerImage]?.alt ?? "Paper presentation award photograph"}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </div>
            )}
          </motion.div>
        </div>,
        document.body
      );
    }


    // Milestone 07 — CrowdCast AI Hackathon Winner: a unique electric-teal holographic split curtain.
    if (selectedAchievement === 6) {
      const hackathonPhotos = [
        { src: "/achievements/IH-1.jpg", alt: "CrowdCast AI winning team recognition at Internal Hackathon 2026", caption: "Winner · Internal Hackathon 2026" },
        { src: "/achievements/IH-2.jpg", alt: "CrowdCast AI event attendance prediction platform presentation", caption: "CrowdCast AI · Event Intelligence" },
      ];
      return createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#141518]/90 p-3 backdrop-blur-xl sm:p-6 overscroll-none"
          role="dialog"
          aria-modal="true"
          aria-label="CrowdCast AI hackathon winner milestone"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4 }}
            onClick={(event) => event.stopPropagation()}
            className="relative h-[94dvh] max-h-[94dvh] w-full max-w-6xl overflow-hidden rounded-[28px] border border-teal-200/20 bg-[#141518] shadow-[0_35px_140px_rgba(0,0,0,0.8)]"
          >
            <div className="h-full overflow-y-auto overscroll-contain">
              <div className="sticky top-0 z-40 flex items-center justify-between border-b border-teal-100/10 bg-[#141518]/90 px-5 py-4 backdrop-blur-xl sm:px-8">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.25em] text-teal-200/70">
                    MILESTONE / 07 · HACKATHON WINNER
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/45">{item.subtitle}</p>
                </div>
                <button
                  type="button"
                  aria-label="Close milestone"
                  onClick={close}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xl text-white/75 transition hover:bg-white/10"
                >
                  ×
                </button>
              </div>

              <div className="relative min-h-[620px] overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.16),transparent_64%)] sm:min-h-[760px]">
                <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(45,212,191,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(45,212,191,0.16)_1px,transparent_1px)] [background-size:42px_42px]" />
                <div className="relative z-10 mx-auto grid w-full max-w-5xl gap-5 px-4 py-8 sm:grid-cols-2 sm:px-8 sm:py-12">
                  {hackathonPhotos.map((photo, index) => (
                    <motion.button
                      key={photo.src}
                      type="button"
                      onClick={() => setTopScorerImage(index)}
                      initial={{ opacity: 0, y: 34, scale: 0.94 }}
                      animate={
                        topScorerCurtainOpen
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 34, scale: 0.94 }
                      }
                      transition={{
                        duration: 0.75,
                        delay: topScorerCurtainOpen ? 0.68 + index * 0.2 : 0,
                        ease: [0.22, 0.7, 0.2, 1],
                      }}
                      className={`group relative block w-full overflow-hidden rounded-2xl border border-teal-100/20 bg-[#141518]/40 text-left shadow-[0_25px_80px_rgba(0,0,0,0.5)] ${
                        topScorerCurtainOpen ? "pointer-events-auto" : "pointer-events-none"
                      }`}
                    >
                      <div className="relative h-[320px] sm:h-[440px]">
                        <Image
                          src={photo.src ?? "/achievements/BP-1.jpg"}
                          alt={photo.alt ?? "Project achievement photograph"}
                          fill
                          sizes="(max-width: 768px) 94vw, 45vw"
                          className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="border-t border-teal-100/10 bg-[#141518]/65 px-4 py-4">
                        <p className="font-mono text-[9px] tracking-[0.16em] text-teal-100/70">
                          {index === 0 ? "WINNING TEAM" : "AI PLATFORM DEMO"}
                        </p>
                        <p className="mt-2 text-sm text-white/85">{photo.caption}</p>
                        <p className="mt-1 text-[10px] text-white/40">Select to view full size</p>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Electric-teal and ultraviolet segmented curtains with luminous circuit seams */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-20 flex overflow-hidden transition-opacity duration-500 ${
                    topScorerCurtainOpen ? "opacity-0 delay-[950ms]" : "opacity-100"
                  }`}
                >
                  <motion.div
                    initial={false}
                    animate={
                      topScorerCurtainOpen
                        ? { x: "-108%", rotateY: 20, skewY: -2 }
                        : { x: "0%", rotateY: 0, skewY: 0 }
                    }
                    transition={{ duration: 1.65, ease: [0.76, 0, 0.18, 1] }}
                    className="relative h-full w-1/2 origin-left border-r border-teal-100/35 bg-[repeating-linear-gradient(90deg,#031417_0px,#141518_14px,#1C1D20_28px,#12384d_42px,#06343a_56px,#031417_70px)] shadow-[inset_-35px_0_60px_rgba(0,0,0,0.75)]"
                  >
                    <div className="absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-teal-100/35 via-cyan-200/10 to-transparent" />
                    <div className="absolute inset-y-0 left-[24%] w-px bg-gradient-to-b from-transparent via-teal-100/25 to-transparent" />
                    <div className="absolute inset-y-0 left-[50%] w-px bg-gradient-to-b from-transparent via-[#141518]/55 to-transparent" />
                    <div className="absolute inset-y-0 left-[76%] w-px bg-gradient-to-b from-transparent via-cyan-100/20 to-transparent" />
                    <div className="absolute inset-5 rounded-l-xl border border-teal-100/20" />
                    <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-transparent via-teal-200/65 to-transparent" />
                    <div className="absolute bottom-[18%] left-[12%] h-16 w-16 rounded-full border border-teal-200/25 shadow-[0_0_35px_rgba(45,212,191,0.15)]" />
                  </motion.div>
                  <motion.div
                    initial={false}
                    animate={
                      topScorerCurtainOpen
                        ? { x: "108%", rotateY: -20, skewY: 2 }
                        : { x: "0%", rotateY: 0, skewY: 0 }
                    }
                    transition={{ duration: 1.65, ease: [0.76, 0, 0.18, 1] }}
                    className="relative h-full w-1/2 origin-right border-l border-violet-100/30 bg-[repeating-linear-gradient(90deg,#031417_0px,#12384d_16px,#3a2360_30px,#1C1D20_44px,#141518_58px,#031417_72px)] shadow-[inset_35px_0_60px_rgba(0,0,0,0.75)]"
                  >
                    <div className="absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-violet-100/30 via-teal-200/10 to-transparent" />
                    <div className="absolute inset-y-0 right-[24%] w-px bg-gradient-to-b from-transparent via-violet-100/25 to-transparent" />
                    <div className="absolute inset-y-0 right-[50%] w-px bg-gradient-to-b from-transparent via-[#141518]/55 to-transparent" />
                    <div className="absolute inset-y-0 right-[76%] w-px bg-gradient-to-b from-transparent via-teal-100/20 to-transparent" />
                    <div className="absolute inset-5 rounded-r-xl border border-violet-100/20" />
                    <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-transparent via-violet-200/60 to-transparent" />
                    <div className="absolute bottom-[18%] right-[12%] h-16 w-16 rounded-full border border-violet-200/25 shadow-[0_0_35px_rgba(167,139,250,0.15)]" />
                  </motion.div>
                </div>

                {!topScorerCurtainOpen && (
                  <button
                    type="button"
                    aria-label="Reveal CrowdCast AI hackathon milestone"
                    onClick={() => setTopScorerCurtainOpen(true)}
                    className="absolute inset-0 z-30 flex cursor-pointer items-center justify-center bg-[#141518]/5"
                  >
                    <span className="rounded-full border border-teal-100/45 bg-[#141518]/90 px-7 py-3 text-[10px] uppercase tracking-[0.22em] text-teal-50 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm transition hover:bg-[#1C1D20]">
                      Reveal the win
                    </span>
                  </button>
                )}
              </div>

              <div className="border-t border-teal-100/10 px-5 py-8 sm:px-8 sm:py-10">
                <p className="font-mono text-[10px] tracking-[0.2em] text-teal-200/70">
                  {item.detail}
                </p>
                <p className="mt-4 max-w-4xl text-sm leading-7 text-white/65">
                  {item.story}
                </p>
                <div className="mt-6 rounded-2xl border border-teal-100/10 bg-teal-950/20 p-5">
                  <p className="font-mono text-[9px] tracking-[0.2em] text-teal-100/55">
                    CROWDCAST AI · EVENT INTELLIGENCE
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Event type · Promotion score · Historical attendance · Guest influence · Competing events
                    <br />
                    Attendance probability · Model confidence · Budget allocation insights · Feature impact analysis
                  </p>
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-teal-100/25 bg-teal-950/25 px-5 py-3 text-xs text-teal-50/90 transition hover:border-teal-100/60 hover:bg-teal-900/35"
                  >
                    View LinkedIn post <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                )}
              </div>
            </div>

            {topScorerImage !== null && (
              <div
                className="fixed inset-0 z-[120] flex items-center justify-center bg-[#141518]/95 p-3 sm:p-8"
                onClick={() => setTopScorerImage(null)}
              >
                <button
                  type="button"
                  aria-label="Close full hackathon image"
                  onClick={() => setTopScorerImage(null)}
                  className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141518]/50 text-2xl text-white"
                >
                  ×
                </button>
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative h-[88vh] w-full max-w-6xl"
                  onClick={(event) => event.stopPropagation()}
                >
                  <Image
                    src={hackathonPhotos[topScorerImage]?.src ?? "/achievements/IH-1.jpg"}
                    alt={hackathonPhotos[topScorerImage]?.alt ?? "CrowdCast AI hackathon photograph"}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </div>
            )}
          </motion.div>
        </div>,
        document.body
      );
    }

    // Milestone 05 — Academic Excellence: a dedicated violet-and-silver curtain reveal.
    if (selectedAchievement === 4) {
      return createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#141518]/90 p-3 backdrop-blur-xl sm:p-6 overscroll-none"
          role="dialog"
          aria-modal="true"
          aria-label="Academic Excellence milestone"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4 }}
            onClick={(event) => event.stopPropagation()}
            className="relative h-[94dvh] max-h-[94dvh] w-full max-w-6xl overflow-hidden rounded-[28px] border border-violet-200/20 bg-[#141518] shadow-[0_35px_140px_rgba(0,0,0,0.8)]"
          >
            <div className="h-full overflow-y-auto overscroll-contain">
              {/* Header */}
              <div className="sticky top-0 z-40 flex items-center justify-between border-b border-violet-100/10 bg-[#141518]/90 px-5 py-4 backdrop-blur-xl sm:px-8">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.25em] text-violet-200/65">
                    MILESTONE / 05
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/45">{item.subtitle}</p>
                </div>
                <button
                  type="button"
                  aria-label="Close milestone"
                  onClick={close}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xl text-white/75 transition hover:bg-white/10"
                >
                  ×
                </button>
              </div>

              {/* Image revealed behind the curtain */}
              <div className="relative min-h-[460px] overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.16),transparent_68%)] sm:min-h-[600px]">
                <motion.button
                  type="button"
                  onClick={() => setTopScorerImage(0)}
                  initial={{ opacity: 0, y: 38, scale: 0.94 }}
                  animate={
                    topScorerCurtainOpen
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 38, scale: 0.94 }
                  }
                  transition={{
                    duration: 0.85,
                    delay: topScorerCurtainOpen ? 0.9 : 0,
                    ease: [0.22, 0.7, 0.2, 1],
                  }}
                  className={`relative z-10 mx-auto block w-full max-w-4xl px-5 py-8 text-left sm:px-8 sm:py-10 ${
                    topScorerCurtainOpen
                      ? "pointer-events-auto"
                      : "pointer-events-none"
                  }`}
                >
                  <div className="group relative overflow-hidden rounded-2xl border border-violet-100/15 bg-[#141518]/30">
                    <div className="relative h-[340px] sm:h-[480px]">
                      <Image
                        src="/achievements/mahatma-gandhi-1.jpg"
                        alt="Mahatma Gandhi Merit Scholarship academic excellence award"
                        fill
                        sizes="(max-width: 768px) 90vw, 80vw"
                        className="object-contain transition-transform duration-700 group-hover:scale-[1.025]"
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141518]/90 to-transparent px-5 pb-5 pt-16">
                      <p className="font-mono text-[9px] tracking-[0.2em] text-violet-100/70">
                        ACADEMIC RECOGNITION / 05
                      </p>
                      <p className="mt-2 text-sm text-white/85">
                        A milestone earned through dedication and consistency
                      </p>
                      <p className="mt-1 text-[10px] text-white/40">
                        Touch the photograph to view it full size
                      </p>
                    </div>
                  </div>
                </motion.button>

                {/* Midnight-violet velvet curtain with silver trim */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-20 flex overflow-hidden transition-opacity duration-500 ${
                    topScorerCurtainOpen
                      ? "opacity-0 delay-[1100ms]"
                      : "opacity-100"
                  }`}
                >
                  <motion.div
                    initial={false}
                    animate={
                      topScorerCurtainOpen
                        ? { x: "-105%", rotateY: 18 }
                        : { x: "0%", rotateY: 0 }
                    }
                    transition={{
                      duration: 1.8,
                      ease: [0.76, 0, 0.18, 1],
                    }}
                    className="relative h-full w-1/2 origin-left border-r border-slate-200/20 bg-[repeating-linear-gradient(90deg,#160d2d_0px,#26164b_18px,#493477_34px,#302052_48px,#160d2d_68px)] shadow-[inset_-35px_0_55px_rgba(0,0,0,0.65)]"
                  >
                    <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-200/25 via-violet-200/10 to-transparent" />
                    <div className="absolute inset-y-0 left-[22%] w-px bg-gradient-to-b from-transparent via-violet-100/20 to-transparent" />
                    <div className="absolute inset-y-0 left-[48%] w-px bg-gradient-to-b from-transparent via-[#141518]/40 to-transparent" />
                    <div className="absolute inset-y-0 left-[72%] w-px bg-gradient-to-b from-transparent via-violet-100/15 to-transparent" />
                    <div className="absolute inset-5 rounded-l-xl border border-violet-100/15" />
                  </motion.div>

                  <motion.div
                    initial={false}
                    animate={
                      topScorerCurtainOpen
                        ? { x: "105%", rotateY: -18 }
                        : { x: "0%", rotateY: 0 }
                    }
                    transition={{
                      duration: 1.8,
                      ease: [0.76, 0, 0.18, 1],
                    }}
                    className="relative h-full w-1/2 origin-right border-l border-slate-200/20 bg-[repeating-linear-gradient(90deg,#160d2d_0px,#26164b_18px,#493477_34px,#302052_48px,#160d2d_68px)] shadow-[inset_35px_0_55px_rgba(0,0,0,0.65)]"
                  >
                    <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-slate-200/25 via-violet-200/10 to-transparent" />
                    <div className="absolute inset-y-0 left-[22%] w-px bg-gradient-to-b from-transparent via-violet-100/20 to-transparent" />
                    <div className="absolute inset-y-0 left-[48%] w-px bg-gradient-to-b from-transparent via-[#141518]/40 to-transparent" />
                    <div className="absolute inset-y-0 left-[72%] w-px bg-gradient-to-b from-transparent via-violet-100/15 to-transparent" />
                    <div className="absolute inset-5 rounded-r-xl border border-violet-100/15" />
                  </motion.div>

                  <motion.div
                    initial={false}
                    animate={
                      topScorerCurtainOpen
                        ? { opacity: 0, scaleY: 0.4 }
                        : { opacity: 1, scaleY: 1 }
                    }
                    transition={{ duration: 0.7 }}
                    className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-slate-200/70 to-transparent shadow-[0_0_18px_rgba(226,232,240,0.65)]"
                  />
                </div>

                {!topScorerCurtainOpen && (
                  <button
                    type="button"
                    aria-label="Open the violet curtain"
                    onClick={() => setTopScorerCurtainOpen(true)}
                    className="absolute inset-0 z-30 flex cursor-pointer items-center justify-center bg-[#141518]/5"
                  >
                    <span className="rounded-full border border-slate-200/40 bg-[#141518]/90 px-7 py-3 text-[10px] uppercase tracking-[0.24em] text-slate-100 shadow-[0_0_35px_rgba(148,163,184,0.15)] backdrop-blur-md transition duration-300 hover:border-slate-100/70 hover:bg-[#1C1D20]">
                      Touch to reveal
                    </span>
                  </button>
                )}
              </div>

              {/* Academic Excellence story */}
              <div className="border-t border-violet-100/10 px-5 py-8 sm:px-8 sm:py-10">
                <p className="font-mono text-[10px] tracking-[0.2em] text-violet-200/70">
                  {item.detail}
                </p>
                <p className="mt-4 max-w-4xl text-sm leading-7 text-white/65">
                  {item.story}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-violet-100/25 bg-violet-950/25 px-5 py-3 text-xs text-violet-50/90 transition hover:border-violet-100/60 hover:bg-violet-900/35"
                  >
                    View LinkedIn post <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                )}
              </div>
            </div>

            {/* Full-size image viewer */}
            {topScorerImage !== null && (
              <div
                className="fixed inset-0 z-[120] flex items-center justify-center bg-[#141518]/95 p-3 sm:p-8"
                onClick={() => setTopScorerImage(null)}
              >
                <button
                  type="button"
                  aria-label="Close full image"
                  onClick={() => setTopScorerImage(null)}
                  className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141518]/50 text-2xl text-white"
                >
                  ×
                </button>
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative h-[88vh] w-full max-w-6xl"
                  onClick={(event) => event.stopPropagation()}
                >
                  <Image
                    src="/achievements/mahatma-gandhi-1.jpg"
                    alt="Academic Excellence scholarship award in full view"
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </div>
            )}
          </motion.div>
        </div>,
        document.body
      );
    }

    if (selectedAchievement === 5) {
  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#141518]/90 p-3 backdrop-blur-xl sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Mahatma Gandhi Merit Scholarship milestone"
      onClick={close}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        onClick={(event) => event.stopPropagation()}
        className="relative h-[94dvh] max-h-[94dvh] w-full max-w-6xl overflow-hidden rounded-[28px] border border-emerald-200/20 bg-[#141518] shadow-[0_35px_140px_rgba(0,0,0,0.8)]"
      >
        <div className="h-full overflow-y-auto overscroll-contain">
          {/* Header */}
          <div className="sticky top-0 z-40 flex items-center justify-between border-b border-emerald-100/10 bg-[#141518]/90 px-5 py-4 backdrop-blur-xl sm:px-8">
            <div>
              <p className="font-mono text-[9px] tracking-[0.25em] text-emerald-200/65">
                MILESTONE / 06
              </p>
              <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                {item.title}
              </h3>
            </div>

            <button
              type="button"
              aria-label="Close milestone"
              onClick={close}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xl text-white/75 transition hover:bg-white/10"
            >
              ×
            </button>
          </div>

          {/* Curtain reveal area */}
          <div className="relative min-h-[460px] overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.14),transparent_68%)] sm:min-h-[600px]">

            {/* Image revealed after curtain opens */}
            <motion.button
              type="button"
              onClick={() => setTopScorerImage(0)}
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={
                topScorerCurtainOpen
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 40, scale: 0.94 }
              }
              transition={{
                duration: 0.85,
                delay: topScorerCurtainOpen ? 0.9 : 0,
                ease: [0.22, 0.7, 0.2, 1],
              }}
              className={`relative z-10 mx-auto block w-full max-w-4xl px-5 py-8 text-left sm:px-8 sm:py-10 ${
                topScorerCurtainOpen
                  ? "pointer-events-auto"
                  : "pointer-events-none"
              }`}
            >
              <div className="group relative overflow-hidden rounded-2xl border border-emerald-100/15 bg-[#141518]/30">
                <div className="relative h-[340px] sm:h-[480px]">
                  <Image
                    src={item.image ?? "/achievements/mahatma-gandhi-merit-second.jpg"}
                    alt="Hari receiving the Mahatma Gandhi Merit Scholarship for the second time"
                    fill
                    sizes="(max-width: 768px) 90vw, 80vw"
                    className="object-contain transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                </div>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141518]/90 to-transparent px-5 pb-5 pt-16">
                  <p className="font-mono text-[9px] tracking-[0.2em] text-emerald-100/65">
                    SCHOLARSHIP / SECOND AWARD
                  </p>
                  <p className="mt-2 text-sm text-white/85">
                    A recognition earned through consistency
                  </p>
                  <p className="mt-1 text-[10px] text-white/40">
                    Touch the photograph to view it full size
                  </p>
                </div>
              </div>
            </motion.button>

            {/* Emerald and gold curtain */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-20 flex transition-opacity duration-500 ${
                topScorerCurtainOpen
                  ? "opacity-0 delay-[1000ms]"
                  : "opacity-100"
              }`}
            >
              <motion.div
                initial={false}
                animate={
                  topScorerCurtainOpen
                    ? { x: "-103%" }
                    : { x: "0%" }
                }
                transition={{
                  duration: 1.7,
                  ease: [0.72, 0, 0.18, 1],
                }}
                className="relative h-full w-1/2 border-r border-emerald-100/25 bg-[repeating-linear-gradient(90deg,#03251b_0px,#075b42_20px,#0c8a62_38px,#075b42_56px,#03251b_74px)] shadow-[inset_-28px_0_45px_rgba(0,0,0,0.55)]"
              >
                <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-emerald-100/25 to-transparent" />
                <div className="absolute inset-5 rounded-l-xl border border-emerald-100/15" />
                <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-transparent via-amber-200/40 to-transparent" />
              </motion.div>

              <motion.div
                initial={false}
                animate={
                  topScorerCurtainOpen
                    ? { x: "103%" }
                    : { x: "0%" }
                }
                transition={{
                  duration: 1.7,
                  ease: [0.72, 0, 0.18, 1],
                }}
                className="relative h-full w-1/2 border-l border-emerald-100/25 bg-[repeating-linear-gradient(90deg,#03251b_0px,#075b42_20px,#0c8a62_38px,#075b42_56px,#03251b_74px)] shadow-[inset_28px_0_45px_rgba(0,0,0,0.55)]"
              >
                <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-emerald-100/25 to-transparent" />
                <div className="absolute inset-5 rounded-r-xl border border-emerald-100/15" />
                <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-transparent via-amber-200/40 to-transparent" />
              </motion.div>
            </div>

            {/* Reveal button */}
            {!topScorerCurtainOpen && (
              <button
                type="button"
                aria-label="Open the emerald curtain"
                onClick={() => setTopScorerCurtainOpen(true)}
                className="absolute inset-0 z-30 flex cursor-pointer items-center justify-center bg-[#141518]/5"
              >
                <span className="rounded-full border border-emerald-100/40 bg-[#141518]/90 px-7 py-3 text-[10px] uppercase tracking-[0.22em] text-emerald-50 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm transition hover:bg-[#1C1D20]">
                  Touch to reveal
                </span>
              </button>
            )}
          </div>

          {/* Milestone story */}
          <div className="border-t border-emerald-100/10 px-5 py-8 sm:px-8 sm:py-10">
            <p className="font-mono text-[10px] tracking-[0.2em] text-emerald-200/70">
              {item.detail}
            </p>

            <p className="mt-4 max-w-4xl text-sm leading-7 text-white/65">
              {item.story}
            </p>
            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-100/25 bg-emerald-950/25 px-5 py-3 text-xs text-emerald-50/90 transition hover:border-emerald-100/60 hover:bg-emerald-900/35"
              >
                View LinkedIn post <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            )}
          </div>
        </div>

        {/* Full-size image viewer */}
        {topScorerImage !== null && (
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#141518]/95 p-3 sm:p-8"
            onClick={() => setTopScorerImage(null)}
          >
            <button
              type="button"
              aria-label="Close full image"
              onClick={() => setTopScorerImage(null)}
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141518]/50 text-2xl text-white"
            >
              ×
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-[88vh] w-full max-w-6xl"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={item.image ?? "/achievements/mahatma-gandhi-merit-second.jpg"}
                alt="Mahatma Gandhi Merit Scholarship award photograph"
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>,
    document.body
  );
}
    return createPortal(
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#141518]/80 p-4 backdrop-blur-md sm:p-8 overscroll-none" role="dialog" aria-modal="true" aria-label={`${item.title} details`} onClick={close}>
        <motion.div initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }} onClick={(event) => event.stopPropagation()} className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-[28px] border border-white/15 bg-[#080d16] shadow-[0_30px_120px_rgba(0,0,0,0.7)]">
          <div className="grid md:grid-cols-[1.2fr_0.8fr]"><div className="relative min-h-[260px] bg-[#141518] sm:min-h-[420px]"><Image src={item.image ?? "/achievements/top-scorer-milestone.jpg"} alt={`${item.title ?? "Achievement"} photograph`} fill sizes="(max-width: 768px) 100vw, 60vw" className="object-contain"/></div><div className="relative flex flex-col justify-center p-6 sm:p-9"><p className="font-mono text-[10px] tracking-[0.2em]" style={{ color: item.accent }}>{item.detail} / {item.index}</p><h3 className="mt-4 text-3xl font-semibold tracking-tight text-white">{item.title}</h3><p className="mt-2 text-sm text-white/55">{item.subtitle}</p><p className="mt-6 text-sm leading-7 text-white/65">{item.story}</p><button type="button" onClick={close} className="mt-8 w-fit rounded-full border border-white/15 px-5 py-2.5 text-xs text-white/70 transition hover:border-white/30 hover:bg-white/[0.06]">Close milestone</button></div></div>
          <button type="button" onClick={close} aria-label="Close details" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#141518]/50 text-white/80">×</button>
        </motion.div>
      </div>,
      document.body
    );
  })()}
</section>

{/* About */}


      {/* Leadership & Impact */}
      <section id="leadership" className="relative z-10 overflow-hidden border-y border-white/[0.07] bg-[#1C1D20]/80">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-28 top-20 h-96 w-96 rounded-full bg-[#FF5F00]/[0.08] blur-[120px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:56px_56px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-28">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#FF5F00]">People · Purpose · Impact</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                Leadership <span className="text-white/35">&amp; impact.</span>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-white/50 md:text-base">
              Building with people, leading with purpose, and turning shared ideas into meaningful experiences.
            </p>
          </div>

          <article className="relative overflow-hidden rounded-[30px] border border-white/[0.09] bg-[#141518]/85">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FF5F00]/[0.07] blur-[100px]" />
            <div className="relative grid gap-8 p-6 md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:p-10">
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#FF5F00]/30 bg-[#FF5F00]/[0.08] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8A3D]">
                    Core Team Lead
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
                    IIYC · 2026
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-semibold leading-tight tracking-tight text-white md:text-3xl">
                  Inspire India Youth Conclave
                </h3>
                <p className="mt-2 text-sm text-white/45">Kumaraguru College of Liberal Arts and Science</p>

                <p className="mt-6 text-sm leading-7 text-white/65">
                  Grateful to have contributed as a Lead in the Core Organizing Team for Inspire India Youth Conclave 2026. The conclave centered around <span className="text-white">“The Human Edge”</span> — exploring how critical thinking, empathy, ethical leadership, and purposeful innovation remain uniquely human strengths in an age shaped by automation and technology.
                </p>
                <p className="mt-4 text-sm leading-7 text-white/55">
                  I worked closely with an incredible group of volunteers to plan, coordinate, and execute key aspects of the conclave, helping create a smooth and meaningful experience for participants. The event brought together speakers, entrepreneurs, innovators, and change-makers through power talks, panel discussions, and immersive sessions.
                </p>
                <p className="mt-4 text-sm leading-7 text-white/55">
                  One memorable moment was interacting with <a href="https://www.linkedin.com/in/krishna-mckenzie-364085282/" target="_blank" rel="noreferrer" className="font-medium text-[#FF8A3D] underline decoration-[#FF5F00]/35 underline-offset-4 transition hover:text-[#FFD08A]">Krishna Mckenzie</a>, Founder of Solitude Farm, Auroville. His “Plate to Purpose” session highlighted the connection between food, sustainability, and human wellbeing.
                </p>

                <div className="mt-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">Skills strengthened</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["Leadership & team coordination", "Event planning & execution", "Stakeholder management", "Collaborative problem solving"].map((skill) => (
                      <span key={skill} className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3 py-2 text-xs text-white/60">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_leadership-youthleadership-iiyc-ugcPost-7438527932140249088-Qx8c/?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-[#FF5F00]/35 bg-[#FF5F00]/[0.08] px-5 py-3 text-sm font-medium text-[#FF8A3D] transition hover:border-[#FF5F00]/70 hover:bg-[#FF5F00]/[0.15]"
                >
                  View leadership story <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="grid content-start gap-4 sm:grid-cols-2 md:grid-cols-1">
                {[
                  { src: "/achievements/L-1.jpg", alt: "Inspire India Youth Conclave 2026 leadership experience, photo one" },
                  { src: "/achievements/L-2.jpeg", alt: "Inspire India Youth Conclave 2026 leadership experience, photo two" },
                ].map((photo, index) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setLearningImage({ src: photo.src, alt: photo.alt })}
                    aria-label={`Open leadership photo ${index + 1}`}
                    className="group/leadership relative block aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-white/[0.09] bg-[#1C1D20] text-left outline-none transition hover:border-[#FF5F00]/55 focus-visible:ring-2 focus-visible:ring-[#FF5F00]"
                  >
                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover transition duration-700 group-hover/leadership:scale-[1.045] group-hover/leadership:brightness-110" />
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition duration-300 group-hover/leadership:bg-black/25 group-hover/leadership:opacity-100">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-black/55 text-xl text-white backdrop-blur">＋</span>
                    </span>
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[9px] tracking-[0.15em] text-white/70 backdrop-blur">
                      IIYC / 2026 / 0{index + 1}
                    </span>
                  </button>
                ))}
                <div className="rounded-[20px] border border-[#FF5F00]/15 bg-[#FF5F00]/[0.04] p-5 sm:col-span-2 md:col-span-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF8A3D]">The Human Edge</p>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Critical thinking. Empathy. Ethical leadership. Purposeful innovation.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>

        <AnimatePresence>
          {!leadershipPuzzleSolved && (
            <motion.div
              className="absolute inset-0 z-40 flex items-center justify-center overflow-hidden bg-[#17181B]/[0.985] px-5 py-12 backdrop-blur-xl"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: "-100%", scale: 0.97, transition: { duration: 0.85, ease: [0.22, 0.7, 0.2, 1] } }}
            >
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-[min(78vw,680px)] w-[min(78vw,680px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5F00]/[0.09] blur-[110px]" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />
              </div>

              <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF5F00]">Leadership / Teamwork / Impact</p>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
                  Leadership <span className="text-white/35">&amp; impact.</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
                  Every meaningful achievement is made of people, purpose, and connected pieces.
                </p>

                <div className="mt-9 flex w-full max-w-2xl flex-col items-center">
                  <div className="mb-3 flex w-full items-center justify-between px-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                    <span>Find the missing piece</span>
                    <span>Drag →</span>
                  </div>
                  <div ref={leadershipPuzzleTrackRef} className="relative h-28 w-full rounded-2xl border border-white/[0.08] bg-white/[0.025] px-3 sm:h-32">
                    <div className="absolute inset-x-5 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-[#FF5F00]/10 via-[#FF5F00]/45 to-[#FF5F00]/10" />
                    <div className="absolute right-3 top-1/2 flex h-[72px] w-[72px] -translate-y-1/2 items-center justify-center rounded-[18px] border-2 border-dashed border-[#FF5F00]/45 bg-[#FF5F00]/[0.045] sm:right-4 sm:h-[82px] sm:w-[82px]">
                      <Puzzle className="h-10 w-10 text-[#FF5F00]/45 sm:h-12 sm:w-12" strokeWidth={1.25} />
                    </div>

                    <motion.button
                      type="button"
                      aria-label="Drag the leadership puzzle piece into the target to reveal the section"
                      drag="x"
                      dragDirectionLock
                      dragMomentum={false}
                      dragElastic={0.06}
                      dragConstraints={leadershipPuzzleTrackRef}
                      onDragEnd={(_, info) => {
                        const trackWidth = leadershipPuzzleTrackRef.current?.clientWidth ?? 600;
                        if (info.offset.x > trackWidth * 0.48 || info.velocity.x > 700) {
                          setLeadershipPuzzleSolved(true);
                        }
                      }}
                      onClick={() => setLeadershipPuzzleSolved(true)}
                      whileDrag={{ scale: 1.08, rotate: 8, cursor: "grabbing" }}
                      whileHover={{ scale: 1.04 }}
                      className="absolute left-3 top-1/2 z-10 flex h-[72px] w-[72px] -translate-y-1/2 touch-pan-y cursor-grab items-center justify-center rounded-[18px] border border-[#FF5F00]/55 bg-[#FF5F00] text-[#17181B] shadow-[0_0_35px_rgba(255,95,0,0.25)] outline-none focus-visible:ring-2 focus-visible:ring-[#FFD08A] sm:left-4 sm:h-[82px] sm:w-[82px]"
                    >
                      <Puzzle className="h-10 w-10 sm:h-12 sm:w-12" strokeWidth={1.8} />
                    </motion.button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLeadershipPuzzleSolved(true)}
                    className="mt-5 rounded-full border border-white/15 px-5 py-2.5 text-xs text-white/55 transition hover:border-[#FF5F00]/50 hover:text-[#FF8A3D]"
                  >
                    Or tap to reveal leadership
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Learning & Beyond */}
      <section id="learning" className="relative z-10 overflow-hidden border-y border-white/[0.07] bg-[#1C1D20]/75">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-28 top-10 h-80 w-80 rounded-full bg-[#FF5F00]/[0.07] blur-[110px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:58px_58px]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-28">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#FF5F00]">Learning / exploration / growth</p>
              <div className="relative mt-4 inline-flex items-center gap-3">
                <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
                  Learning <span className="text-white/35">&amp; beyond.</span>
                </h2>
                <motion.span
                  aria-hidden="true"
                  className="relative inline-flex shrink-0 items-center justify-center"
                  animate={{ y: [0, -7, 0], rotate: [-5, 3, -5] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <span className="absolute inset-0 scale-150 rounded-full bg-[#FF5F00]/20 blur-xl" />
                  <GraduationCap className="relative h-8 w-8 text-[#FF5F00] drop-shadow-[0_0_12px_rgba(255,95,0,0.45)] md:h-11 md:w-11" strokeWidth={1.7} />
                  <motion.span
                    className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full bg-[#FFD08A]"
                    animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.35, 0.8] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.span>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-7 text-white/45">
              Programs, challenges, and real-world experiences that keep me curious and help me connect technology with meaningful impact.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                number: "01",
                type: "Professional Program",
                title: "AI-Powered Business Analytics",
                organization: "National University of Singapore",
                story: "The intersection of AI and business intelligence has always fascinated me, and my recent program at the National University of Singapore on AI-Powered Business Analytics deepened my expertise in data-driven decision-making. Grateful for this experience and excited to apply these insights in impactful ways!",
                images: [
                  { src: "/achievements/Sin-1.jpg", alt: "AI-Powered Business Analytics program photograph 1" },
                  { src: "/achievements/Sin-2.jpg", alt: "AI-Powered Business Analytics program photograph 2" },
                ],
                link: "https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_the-intersection-of-ai-and-business-intelligence-ugcPost-7309127443678666752-NsTA/?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY",
                linkLabel: "View NUS experience",
              },
              {
                number: "02",
                type: "Student Challenge · Merit",
                title: "Apple Swift Student Challenge 2025",
                organization: "Dyslexia-Friendly Reader · iOS App Development",
                story: "I participated in the Apple Swift Student Challenge 2025 and submitted a Dyslexia-Friendly Reader app designed to make reading more accessible and inclusive. I was also certified with Merit in iOS App Development for both my submission and the development training session. Through this experience, I explored accessibility-focused design, Swift and SwiftUI, and Apple's tools for innovation. It strengthened my passion for building technology that makes a difference. A huge thanks to Apple for this opportunity!",
                images: [
                  { src: "/achievements/Apple-1.jpg", alt: "Apple Swift Student Challenge 2025 photograph 1" },
                  { src: "/achievements/Apple-2.jpg", alt: "Apple Swift Student Challenge 2025 photograph 2" },
                ],
                link: "https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_appleswiftstudentchallenge-iosdevelopment-ugcPost-7322970310863966209-JXs7/?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY",
                linkLabel: "View Swift challenge post",
              },
              {
                number: "03",
                type: "Industry Visit",
                title: "INKER Robotics",
                organization: "Robotics · Automation · Industry Applications",
                story: "Had an incredible opportunity to visit INKER ROBOTICS, where I explored the latest advancements in robotics and automation. Witnessing real-world applications of AI-driven robotics and their impact on industries was truly inspiring. This experience has deepened my passion for innovation and smart automation!",
                images: [
                  { src: "/achievements/R.jpg", alt: "INKER Robotics industry visit photograph" },
                ],
                link: "https://www.linkedin.com/posts/hari-prakash-k-55b3b0282_had-an-incredible-opportunity-to-visit-inker-share-7309128434054545408-r5iE/?utm_source=share&utm_medium=member_ios&rcm=ACoAAETCAhcBs92CFQzs9H5Mg5VgAy-D_b-G2BY",
                linkLabel: "View robotics visit post",
              },
            ].map((course, index) => (
              <motion.article
                key={course.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 0.7, 0.2, 1] }}
                whileHover={{ y: -6 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#1C1D20] shadow-[0_25px_80px_rgba(0,0,0,0.28)] transition-colors duration-500 hover:border-[#FF5F00]/35"
              >
                <div className="relative p-4 pb-0">
                  <div className={`grid gap-2 ${course.images.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                    {course.images.map((photo, photoIndex) => (
                      <button
                        key={photo.src}
                        type="button"
                        aria-label={`Open image: ${photo.alt}`}
                        onClick={() => setLearningImage({ src: photo.src, alt: photo.alt })}
                        className={`group/photo relative block w-full overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#141518] text-left outline-none transition duration-300 hover:border-[#FF5F00]/60 focus-visible:ring-2 focus-visible:ring-[#FF5F00] ${photo.src.endsWith("/R.jpg") || course.images.length > 1 ? "aspect-[4/3]" : "aspect-[16/9]"}`}
                      >
                        {photo.src.endsWith("/R.jpg") ? (
                          <span className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                            <span className="absolute left-1/2 top-1/2 h-[133.33%] w-[75%] -translate-x-1/2 -translate-y-1/2 rotate-360">
                              <Image
                                src={photo.src}
                                alt={photo.alt}
                                fill
                                sizes="(max-width: 1024px) 90vw, 30vw"
                                className="object-contain transition duration-700 ease-out group-hover/photo:brightness-110"
                              />
                            </span>
                          </span>
                        ) : (
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(max-width: 1024px) 90vw, 30vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover/photo:scale-[1.04] group-hover/photo:brightness-110"
                          />
                        )}
                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#141518]/0 opacity-0 transition duration-300 group-hover/photo:bg-[#141518]/25 group-hover/photo:opacity-100">
                          <span className="flex h-11 w-11 scale-90 items-center justify-center rounded-full border border-white/35 bg-[#141518]/65 text-white shadow-xl backdrop-blur transition-transform duration-300 group-hover/photo:scale-100">
                            <span className="text-xl leading-none">＋</span>
                          </span>
                        </span>
                        {course.images.length > 1 && (
                          <span className="pointer-events-none absolute bottom-2 right-2 rounded-full border border-white/15 bg-[#141518]/65 px-2 py-1 font-mono text-[9px] text-white/75 backdrop-blur">
                            0{photoIndex + 1}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-[#FF5F00]/25 bg-[#FF5F00]/[0.08] px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-[#FF8A42]">{course.type}</span>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-white/30">{course.number} / 03</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">{course.title}</h3>
                  <p className="mt-2 text-xs font-medium leading-5 text-white/45">{course.organization}</p>
                  <p className="mt-4 flex-1 text-sm leading-7 text-white/60">{course.story}</p>
                  <a href={course.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#FF5F00]/30 bg-[#FF5F00]/[0.08] px-4 py-2.5 text-xs font-medium text-[#FF8A42] transition hover:border-[#FF5F00]/60 hover:bg-[#FF5F00]/[0.14]">
                    {course.linkLabel}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {learningImage && mounted && createPortal(
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="fixed inset-0 z-[180] flex items-center justify-center bg-[#090A0C]/95 p-3 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setLearningImage(null)}
        >
          <motion.button
            type="button"
            aria-label="Close image preview"
            onClick={() => setLearningImage(null)}
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.07] text-2xl text-white transition hover:border-[#FF5F00]/60 hover:bg-[#FF5F00]/15 sm:right-7 sm:top-7"
            initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ delay: 0.12, duration: 0.25 }}
          >
            ×
          </motion.button>
          <motion.div
            className={`relative ${learningImage.src.endsWith("/R.jpg") ? "aspect-[4/3]" : "aspect-[16/9]"} w-[90vw] max-w-6xl overflow-hidden`}
            initial={{ opacity: 0, scale: 0.88, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            onClick={(event) => event.stopPropagation()}
          >
            {learningImage.src.endsWith("/R.jpg") ? (
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <div className="absolute left-1/2 top-1/2 h-[133.33%] w-[75%] -translate-x-1/2 -translate-y-1/2 rotate-360">
                  <Image
                    src={learningImage.src}
                    alt={learningImage.alt}
                    fill
                    sizes="90vw"
                    priority
                    className="object-contain"
                  />
                </div>
              </div>
            ) : (
              <Image
                src={learningImage.src}
                alt={learningImage.alt}
                fill
                sizes="90vw"
                priority
                className="object-contain"
              />
            )}
          </motion.div>
          <motion.p
            className="absolute bottom-4 left-1/2 max-w-[85vw] -translate-x-1/2 truncate text-center text-xs text-white/55 sm:bottom-6"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
          >
            {learningImage.alt}
          </motion.p>
        </motion.div>,
        document.body
      )}

      <section id="about" className="relative z-10 overflow-hidden border-y border-white/[0.07] bg-[#222426]">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />
          <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[#FF5F00]/10 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-28">
          <div className="grid gap-12 md:grid-cols-[0.82fr_1.18fr] md:items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#FF5F00]">A little about me</p>
              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
                Curious by nature.
                <br />
                <span className="text-white/45">Driven to build.</span>
              </h2>
            </div>

            <div>
              <p className="text-lg leading-8 text-white/75 md:text-xl">
                I’m an Information Technology student passionate about turning ideas into meaningful digital experiences.
              </p>
              <p className="mt-5 text-lg leading-8 text-white/60 md:text-xl">
                I enjoy exploring complex problems, connecting technology with real-world needs, and building solutions that bring clarity, efficiency, and value.
              </p>
              <p className="mt-5 text-lg leading-8 text-white/60 md:text-xl">
                For me, growth comes from staying curious, taking initiative, and creating with purpose.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            <article className="group rounded-2xl border border-white/[0.09] bg-white/[0.025] p-6 transition-colors duration-300 hover:border-[#FF5F00]/35 hover:bg-white/[0.04]">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#FF5F00]">01 / My approach</p>
              <h3 className="mt-4 text-xl font-semibold text-white">Think deeply. Build purposefully.</h3>
              <p className="mt-3 text-sm leading-7 text-white/55">I approach every challenge with curiosity and an analytical mindset—learning from experimentation and turning ideas into practical solutions.</p>
            </article>
            <article className="group rounded-2xl border border-white/[0.09] bg-white/[0.025] p-6 transition-colors duration-300 hover:border-[#FF5F00]/35 hover:bg-white/[0.04]">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#FF5F00]">02 / What I value</p>
              <h3 className="mt-4 text-xl font-semibold text-white">Curiosity. Consistency. Impact.</h3>
              <p className="mt-3 text-sm leading-7 text-white/55">I value continuous learning, attention to detail, and the discipline to keep improving—even when progress happens one step at a time.</p>
            </article>
            <article className="group rounded-2xl border border-white/[0.09] bg-white/[0.025] p-6 transition-colors duration-300 hover:border-[#FF5F00]/35 hover:bg-white/[0.04]">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#FF5F00]">03 / Beyond the code</p>
              <h3 className="mt-4 text-xl font-semibold text-white">People. Perspectives. Possibilities.</h3>
              <p className="mt-3 text-sm leading-7 text-white/55">I enjoy taking initiative, collaborating with diverse teams, and bringing people together to turn shared ideas into meaningful experiences.</p>
            </article>
          </div>
        </div>

        {aboutCoverVisible && (
          <motion.div
            key="about-pixel-cover"
            className="absolute inset-0 z-20 flex items-center justify-center px-6"
            initial={{ opacity: 1 }}
            animate={{ opacity: aboutRevealed ? 0 : 1 }}
            transition={{ duration: 0.3, ease: "linear" }}
            style={{
              backgroundColor: `rgba(28, 29, 32, ${Math.max(0, 1 - aboutScratchProgress * 0.92)})`,
            }}
          >
            <div className="relative flex w-full max-w-[420px] flex-col items-center">
              <div className="absolute -inset-10 rounded-full bg-[#FF5F00]/12 blur-[70px]" />

              <div
                ref={aboutPixelBoxRef}
                className="relative aspect-square w-[min(72vw,340px)] touch-none select-none overflow-hidden rounded-[28px] border border-[#FF5F00]/45 bg-[#1C1D20] shadow-[0_0_90px_rgba(255,95,0,0.18)]"
                onPointerDown={(event) => {
                  setAboutIsScratching(true);
                  event.currentTarget.setPointerCapture(event.pointerId);
                  scratchAboutPixel(event);
                }}
                onPointerMove={(event) => {
                  if (aboutIsScratching || event.buttons === 1) scratchAboutPixel(event);
                }}
                onPointerUp={() => setAboutIsScratching(false)}
                onPointerCancel={() => setAboutIsScratching(false)}
                role="img"
                aria-label="Scratch the pixel portrait to reveal the About Me section"
              >
                <img
                  src="/pixel.jpeg"
                  alt="Pixel portrait"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-contain p-2"
                  style={{ imageRendering: "pixelated" }}
                />

                <div
                  className="pointer-events-none absolute inset-0 grid gap-[2px] p-[2px]"
                  style={{
                    gridTemplateColumns: "repeat(16, minmax(0, 1fr))",
                    gridTemplateRows: "repeat(16, minmax(0, 1fr))",
                  }}
                >
                  {aboutPixelTiles.map((tile) => {
                    const scratched = aboutScratchedTiles.includes(tile.index);
                    return (
                      <motion.span
                        key={tile.index}
                        aria-hidden="true"
                        className="block min-h-0 min-w-0"
                        style={{
                          backgroundColor: scratched ? "transparent" : "rgba(28,29,32,0.48)",
                          border: scratched ? "1px solid transparent" : "1px solid rgba(255,95,0,0.14)",
                          boxShadow: scratched ? "none" : "inset 0 0 8px rgba(255,95,0,0.045)",
                        }}
                        animate={{
                          opacity: scratched ? 0 : 1,
                          scale: scratched ? 0.72 : 1,
                        }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                      />
                    );
                  })}
                </div>

                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.05]" />
              </div>

              <div className="relative mt-7 flex items-center gap-3 rounded-full border border-[#FF5F00]/30 bg-[#1C1D20] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FF7A32]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF5F00]" />
                Scratch to reveal
              </div>
              <p className="relative mt-3 text-center text-xs text-white/45">
                Scratch across the portrait to uncover the content.
              </p>
            </div>
          </motion.div>
        )}
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <div className="relative overflow-hidden rounded-[32px] border border-[#FF5F00]/25 bg-[#1C1D20] p-6 md:p-12">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-[#FF5F00]/10 blur-[100px]" />
          <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-cyan-300/[0.06] blur-[100px]" />

          <div className="relative mx-auto max-w-4xl text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-[#FF5F00]">Have an idea?</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
              Let&apos;s create something
              <span className="text-white/40"> meaningful.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/55 md:text-lg">
              Every great collaboration starts with a conversation. I&apos;d love to hear what you&apos;re building.
            </p>

            <div className="relative mx-auto mt-12 w-full max-w-[620px]">
              <div className="pointer-events-none absolute inset-x-8 bottom-0 h-16 rounded-full bg-black/40 blur-2xl" />

              <div className="relative mx-auto h-[300px] w-full max-w-[540px] [perspective:1200px] sm:h-[340px]">
                {/* Letter sheet, which lifts out of the envelope when opened */}
                <motion.div
                  className={`absolute left-1/2 top-2 w-[86%] -translate-x-1/2 rounded-t-[18px] border border-white/10 bg-[#F2F0EA] px-6 py-6 text-left shadow-[0_18px_50px_rgba(0,0,0,0.25)] sm:px-9 sm:py-8 ${
                    contactLetterOpen ? "z-40 pointer-events-auto" : "z-10 pointer-events-none"
                  }`}
                  initial={false}
                  animate={contactLetterOpen
                    ? { y: -205, rotateX: 0, scale: 1, opacity: 1 }
                    : { y: 88, rotateX: -8, scale: 0.96, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 95, damping: 17, mass: 0.9 }}
                  style={{ transformOrigin: "bottom center", transformStyle: "preserve-3d" }}
                >
                  <div className="flex items-center justify-between border-b border-black/10 pb-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#FF5F00]">A note from Hari</span>
                    <span className="text-[10px] tracking-wider text-black/35">01 / HELLO</span>
                  </div>
                  <p className="mt-5 text-xl font-semibold leading-snug text-[#1C1D20] sm:text-2xl">
                    Let&apos;s turn a good idea into something real.
                  </p>
                  <p className="mt-3 text-sm leading-6 text-black/60 sm:text-base">
                    If you have a project, an opportunity, or simply an interesting idea to discuss, I&apos;m always happy to connect.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-black/45">Looking forward to hearing from you.</span>
                    <a
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=hprakashkathirvel@gmail.com"
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5F00] px-4 py-2.5 text-xs font-semibold text-[#1C1D20] transition hover:bg-[#FF7A32]"
                    >
                      <Mail className="h-4 w-4" /> Send a message
                    </a>
                  </div>
                </motion.div>

                {/* Envelope body and animated flap */}
                <motion.div
                  className="absolute inset-x-0 bottom-0 z-20 h-[220px] overflow-hidden rounded-[22px] border border-[#FF5F00]/35 bg-[#2A2C2F] shadow-[0_28px_70px_rgba(0,0,0,0.4)] sm:h-[250px]"
                  animate={contactLetterOpen ? { y: 18 } : { y: 0 }}
                  transition={{ type: "spring", stiffness: 110, damping: 18 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-[#FF5F00]/[0.06]" />
                  <div className="absolute inset-0">
                    <svg viewBox="0 0 540 250" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0 0 L270 160 L540 0" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
                      <path d="M0 250 L205 92 M540 250 L335 92" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
                      <path d="M0 250 L270 72 L540 250 Z" fill="#303236" stroke="rgba(255,95,0,0.18)" strokeWidth="1.2" />
                    </svg>
                  </div>
                  <motion.div
                    className="absolute left-0 right-0 top-0 z-30 h-[135px] origin-top"
                    animate={contactLetterOpen ? { rotateX: 180, opacity: 0.15 } : { rotateX: 0, opacity: 1 }}
                    transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                  >
                    <svg viewBox="0 0 540 150" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0 0 H540 L270 150 Z" fill="#383A3E" stroke="rgba(255,95,0,0.35)" strokeWidth="1.5" />
                      <path d="M18 0 L270 132 L522 0" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
                    </svg>
                  </motion.div>
                </motion.div>

                {/* Seal stays clickable and becomes a reopen control */}
                <motion.button
                  type="button"
                  onClick={() => setContactLetterOpen((open) => !open)}
                  className="absolute left-1/2 top-[150px] z-40 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border border-[#FF5F00]/45 bg-[#1C1D20] text-[#FF5F00] shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#FF5F00] hover:text-[#1C1D20] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5F00]"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  aria-expanded={contactLetterOpen}
                  aria-label={contactLetterOpen ? "Close contact letter" : "Open contact letter"}
                >
                  <Mail className="h-5 w-5" />
                </motion.button>
              </div>

              <p className="relative z-40 mt-3 text-xs text-white/40">
                {contactLetterOpen ? "Tap the seal to tuck the letter away." : "Click the seal to open your letter."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-7 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <p>© 2026 Hari Prakash. Crafted with purpose.</p>
          <p>Designed & built with Next.js</p>
        </div>
      </footer>
      </div>
    </main>
  );
}
