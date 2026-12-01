import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { portfolioAssets } from "@/data/portfolioAssets";
import StackedProjectsList, { ProjectData } from "@/components/projects/StackedProjectsList";

export const metadata = {
  title: "Projects & Production Work | Abdul Saboor Younas",
  description:
    "Explore 6 production applications by Abdul Saboor Younas: VU Exam Software Clone, Meridian Commerce, ASY Sole, Roadster Flight Simulator, atmo. weather, and VenturePulse Dashboard.",
};

const PROJECTS: ProjectData[] = [
  {
    id: "vu-exam",
    isFeatured: true,
    title: "VU Exam Software Clone",
    category: "EdTech & Examination Platform",
    asset: portfolioAssets.projects.vuExam,
    description:
      "A comprehensive Virtual University examination platform clone built to simulate a realistic online examination experience. The application includes student authentication, examination instructions, interactive MCQ assessments, real-time countdown functionality, question navigation, progress tracking, review marking, and a detailed results dashboard.\n\nStudents can review their answers, calculate their scores, view grades, and print their examination results. The project focuses on delivering a structured, intuitive, and reliable examination workflow.",
    features: [
      "Student login and authentication using ID and password",
      "Comprehensive examination instructions",
      "Multiple-choice questions with single-answer selection",
      "Real-time 60-minute countdown timer",
      "Question navigation panel",
      "Question review marking",
      "Answered, unanswered, and marked progress tracking",
      "Submission confirmation modal",
      "Examination score calculation",
      "Percentage-based results",
      "A+ to F grading system",
      "Detailed correct/incorrect answer review",
      "Print functionality",
    ],
    techStack: ["React 18", "Vite", "Tailwind CSS", "Lucide React"],
    liveDemoUrl: "https://vu-exam-software-app.netlify.app/",
  },
  {
    id: "meridian-commerce",
    title: "Meridian Commerce — High-Performance E-Commerce Marketing Landing Page",
    category: "E-Commerce Growth & Conversion",
    asset: portfolioAssets.projects.meridianCommerce,
    description:
      "A conversion-focused e-commerce marketing landing page engineered for performance, accessibility, and premium brand presentation.\n\nMeridian Commerce combines an editorial-style hero, full-funnel e-commerce service sections, interactive case studies, accessible testimonials, animated FAQ interactions, and a frontend-only growth audit request form.\n\nThe experience prioritizes Core Web Vitals, accessible navigation, optimized image delivery, responsive layouts, and carefully engineered interactions.",
    features: [
      "Sticky accessible navigation & skip-to-content link",
      "IntersectionObserver-based scroll elevation",
      "Keyboard-accessible mobile navigation drawer",
      "Optimized above-the-fold hero & responsive WebP showcase",
      "Proof metrics and client brand strip",
      "Six-card e-commerce services grid",
      "Interactive case study industry filters",
      "Lazy-loaded portfolio images",
      "Dynamically imported accessible detail modal",
      "Accessible testimonials and star ratings",
      "Revenue badges & accessible FAQ accordion",
      "Frontend-only contact form with real-time validation",
      "ARIA-linked error messages & focus management",
      "Interactive confirmation state & semantic footer",
    ],
    techStack: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "WCAG Accessibility"],
    liveDemoUrl: "https://task1-landing-page-01.vercel.app/",
  },
  {
    id: "asy-sole",
    title: "ASY Sole — Premium Fashion E-commerce Frontend",
    category: "Fashion Retail Storefront",
    asset: portfolioAssets.projects.asySole,
    description:
      "A premium fashion e-commerce frontend designed to deliver a modern, immersive, and intuitive online shopping experience.\n\nASY Sole features sophisticated navigation, editorial product presentations, dynamic collections, advanced product filtering, interactive product details, cart management, wishlist functionality, and a frontend checkout preview.\n\nThe application uses reusable React components, persistent shopping state, accessible interactions, and smooth Framer Motion animations to create a complete storefront experience.",
    features: [
      "Mega-menu navigation & mobile navigation drawer",
      "Announcement marquee & editorial hero section",
      "Category cards, featured products, new arrivals and best sellers",
      "Collection pages, instant product search, advanced filters",
      "Sorting, clear-all functionality, empty states",
      "Product galleries, variants & stock management",
      "Quick View modal with focus trap and Escape-to-close",
      "Cart drawer & cart page with stock-capped quantities",
      "Live cart totals & wishlist with live counts",
      "Frontend checkout preview with validated details",
      "Newsletter validation & LocalStorage persistence",
      "Accessible focus states & reduced-motion support",
    ],
    techStack: [
      "React 19",
      "Vite",
      "Tailwind CSS v4",
      "React Router",
      "Framer Motion",
      "Lucide React",
      "Context API",
      "LocalStorage",
    ],
    liveDemoUrl: "https://day08-asy-sole-ecommercestore.netlify.app/",
  },
  {
    id: "roadster-flight",
    title: "ROADSTER FLIGHT SIMULATOR",
    category: "3D Vehicle Simulation & WebGL",
    asset: portfolioAssets.projects.roadsterSimulator,
    description:
      "An interactive 3D vehicle simulation featuring a scripted stunt sequence with a complete six-phase backflip animation.\n\nBuilt with React Three Fiber and Three.js, the simulator demonstrates advanced frontend engineering through 3D rendering, custom kinematic movement, state-machine orchestration, dynamic visual effects, and synthesized audio.\n\nThe stunt follows a strictly monotonic six-phase timeline, ensuring precise animation progression and uninterrupted execution.",
    stuntPhases: [
      { phase: "TAKEOFF", duration: "0.85 s", rotation: "0° → 30°", altitude: "0 → 2.40 m" },
      { phase: "BACKFLIP", duration: "1.50 s", rotation: "30° → 188°", altitude: "2.40 → 7.10 m" },
      { phase: "INVERTED_FLIGHT", duration: "1.00 s", rotation: "188° → 199°", altitude: "7.10 → 7.55 m" },
      { phase: "RIGHTING", duration: "0.95 s", rotation: "199° → 345°", altitude: "7.55 → 2.90 m" },
      { phase: "LANDING", duration: "0.75 s", rotation: "345° → 360°", altitude: "2.90 → 0 m" },
      { phase: "RECOVERY", duration: "0.85 s", rotation: "Hold 360°", altitude: "0 m" },
    ],
    stateMachineSteps: [
      "IDLE",
      "ACCELERATING",
      "DRIVING",
      "TAKEOFF",
      "BACKFLIP",
      "INVERTED_FLIGHT",
      "RIGHTING",
      "LANDING",
      "RECOVERY",
      "DRIVING",
    ],
    features: [
      "Strictly monotonic 6-phase backflip stunt sequence",
      "Total duration 5.90s with adjustable tempo (0.45×–1.50×)",
      "Kinematic stunt movement controller & dynamic visual effects",
      "Zustand-managed deterministic state machine",
      "Custom synthesized Web Audio API sound generator",
      "Night runway lighting and responsive canvas viewport",
    ],
    techStack: [
      "React 19",
      "TypeScript 5.9",
      "Vite 7",
      "vite-plugin-singlefile",
      "Three.js 0.180",
      "React Three Fiber 9",
      "Drei 10",
      "@react-three/postprocessing",
      "Zustand 5",
      "Tailwind CSS 4",
      "Lucide React",
      "Web Audio API",
    ],
    liveDemoUrl: "https://day05-3d-roadster-project.netlify.app/",
  },
  {
    id: "atmo-weather",
    title: "atmo. — Minimal Weather",
    category: "Weather Intelligence & Atmospheric UI",
    asset: portfolioAssets.projects.atmoWeather,
    description:
      "A beautifully designed weather application that combines real-time weather information, global city discovery, interactive forecasts, and atmospheric visual effects.\n\natmo. provides a complete weather experience with geolocation, live local time, current conditions, hourly forecasts, seven-day predictions, detailed weather metrics, and personalized city favorites.\n\nIts minimalist interface combines smooth animations, responsive layouts, custom weather illustrations, and live API integration to create an engaging weather experience.",
    features: [
      "Global city search with debounced geocoding dropdown",
      "One-click geolocation & reverse-geocoded city names",
      "Live local time, date, current weather conditions & feels-like",
      "Interactive next-24-hour forecast & 7-day predictions",
      "Animated temperature-range bars & precipitation probability",
      "Animated compass, UV index, pressure, animated sun-path arc",
      "Celsius/Fahrenheit & km/h and mph toggle",
      "Favorite & recently visited cities with LocalStorage",
      "Elsewhere right now discovery grid & keyboard shortcuts",
      "Animated SVG weather illustrations & canvas particles (rain, snow, stars, mist)",
      "Gradient atmospheric backgrounds and subtle film grain",
    ],
    techStack: [
      "React 19",
      "Vite 7",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "CSS Keyframes",
      "Lucide React",
      "Open-Meteo Forecast API",
      "Open-Meteo Geocoding API",
      "BigDataCloud Reverse Geocoding",
    ],
    liveDemoUrl: "https://myreact-weather-application.netlify.app/",
  },
  {
    id: "venture-pulse",
    title: "VenturePulse — Interactive Sales Analytics Dashboard for High-Growth Ventures",
    category: "B2B SaaS Intelligence & RevOps",
    asset: portfolioAssets.projects.venturePulse,
    description:
      "VenturePulse is an interactive sales intelligence and revenue velocity dashboard designed for founders, Chief Revenue Officers, and revenue operations teams at high-growth startups.\n\nThe platform combines real-time KPI tracking, interactive data visualizations, an actionable CRM pipeline, cohort retention heatmaps, and a live growth and runway scenario simulator.\n\nIt transforms complex business metrics into a clear, interactive analytical experience, helping teams understand sales performance, monitor revenue growth, and explore business scenarios.",
    features: [
      "Interactive sales analytics dashboard & real-time KPI tracking",
      "Revenue velocity metrics & multi-dimensional visualizations",
      "Sortable CRM pipeline with Table and Kanban views",
      "Cohort retention heatmaps & revenue churn analysis",
      "Live growth scenario simulator & runway runway simulator",
      "Interactive business intelligence components & report exports",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Recharts",
      "Lucide React",
      "Canvas Confetti",
    ],
    liveDemoUrl: "https://day13-saas-project.netlify.app/",
  },
];

export default function ProjectsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Top Header & GitHub Button */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16 pb-8 border-b border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#c22908] font-bold px-3.5 py-1.5 rounded-full bg-[#c22908]/15 border border-[#c22908]/30 inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#c22908]" />
            PRODUCTION WORK &amp; CASE STUDIES
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mt-4">
            Featured Projects
          </h1>
          <p className="text-white/60 text-sm sm:text-base mt-2 max-w-2xl">
            A curated showcase of 6 deep-dive web applications demonstrating state machines, 3D WebGL, e-commerce architectures, and SaaS intelligence.
          </p>
        </div>

        {/* REQUIRED TOP GITHUB BUTTON */}
        <a
          href="https://www.github.com/saboor-marketer"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-[#c22908] text-white text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 shadow-md group"
        >
          <GitHubIcon className="w-4 h-4 text-[#c22908] group-hover:scale-110 transition-transform" />
          <span>All Projects on GitHub</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
        </a>
      </div>

      {/* Stacked Scroll Projects List */}
      <StackedProjectsList projects={PROJECTS} />
    </div>
  );
}
