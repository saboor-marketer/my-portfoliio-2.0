import React from "react";
import Link from "next/link";
import { 
  Sparkles, 
  Code, 
  Layout, 
  Gauge, 
  Boxes, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck,
  MessageSquare
} from "lucide-react";

export const metadata = {
  title: "Services & Capabilities | Abdul Saboor Younas",
  description:
    "Explore engineering services by Abdul Saboor Younas: Front-End AI Engineering, Web Development, Figma to Code, Performance Optimization, and Component Systems.",
};

const SERVICES = [
  {
    id: "ai-engineering",
    serviceParam: "Front-End AI Engineering",
    icon: Sparkles,
    badge: "Specialized Service",
    indexStr: "01",
    title: "Front-End AI Engineering",
    technologies: [
      "Anthropic Certifications",
      "Responsive Execution",
      "AI Implementation QA",
    ],
    description:
      "Building modern frontend experiences with AI-assisted development workflows. I leverage AI capabilities to accelerate implementation, improve development efficiency, validate AI-generated code, and ensure responsive, accessible, and production-ready interfaces.",
    highlights: [
      "Integration of Anthropic Claude APIs & Model Context Protocol (MCP)",
      "Automated frontend verification and AI output testing",
      "Accelerated UI prototyping without technical debt",
      "Reliable human-in-the-loop engineering standards",
    ],
  },
  {
    id: "web-development",
    serviceParam: "Web Development",
    icon: Code,
    badge: "Core Engineering",
    indexStr: "02",
    title: "Web Development",
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    description:
      "Developing scalable, responsive, and modern web applications using React and Next.js. From interactive interfaces to reusable components, I focus on clean architecture, maintainability, and excellent user experiences.",
    highlights: [
      "Next.js App Router architecture & Server/Client boundaries",
      "Strict TypeScript typings preventing runtime anomalies",
      "Responsive, fluid designs across mobile and 4K displays",
      "Accessible interactions following WCAG guidelines",
    ],
  },
  {
    id: "figma-to-code",
    serviceParam: "Figma to Code",
    icon: Layout,
    badge: "Pixel-Perfect Conversion",
    indexStr: "03",
    title: "Figma to Code",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript ES6+",
      "Bootstrap",
    ],
    description:
      "Transforming Figma designs into pixel-accurate, responsive, and functional websites. I focus on design consistency, clean markup, cross-device compatibility, and smooth interactions.",
    highlights: [
      "100% fidelity to typographic scales and spacing grids",
      "Fluid auto-layout conversion to modern CSS Grid/Flexbox",
      "Zero layout shifts across breakpoints",
      "Clean, semantic, and searchable markup",
    ],
  },
  {
    id: "performance-optimization",
    serviceParam: "Performance Optimization",
    icon: Gauge,
    badge: "Speed & Core Web Vitals",
    indexStr: "04",
    title: "Performance Optimization",
    technologies: [
      "Lighthouse",
      "Vite",
      "Lazy Loading",
    ],
    description:
      "Improving web application performance through optimized assets, efficient bundling, lazy loading, and modern development practices. My goal is to deliver faster-loading websites and better user experiences.",
    highlights: [
      "Core Web Vitals tuning: LCP, INP, and CLS audit",
      "Tree-shaking, code splitting & dynamic asset imports",
      "Bundle size minimization and Vite compilation caching",
      "Targeting 90+ Lighthouse across all metrics",
    ],
  },
  {
    id: "component-systems",
    serviceParam: "Component Systems",
    icon: Boxes,
    badge: "Architecture & Scale",
    indexStr: "05",
    title: "Component Systems",
    technologies: [
      "React Hooks",
      "TypeScript",
    ],
    description:
      "Building reusable, scalable component systems with React Hooks and TypeScript. I focus on component consistency, type safety, maintainability, and efficient frontend architecture.",
    highlights: [
      "Reusable design token abstractions and compound components",
      "Custom React hooks for state isolation and clean business logic",
      "Comprehensive TypeScript interfaces and prop validation",
      "Extensible architecture ready for multi-team scale",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#c22908] font-bold px-3.5 py-1.5 rounded-full bg-[#c22908]/15 border border-[#c22908]/30 inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#c22908]" />
          TECHNICAL SPECIALIZATIONS
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mt-4">
          Services &amp; Capabilities
        </h1>
        <p className="text-white/60 text-base sm:text-lg mt-3 leading-relaxed">
          Delivering end-to-end frontend engineering excellence, from AI-assisted workflows to robust component architectures.
        </p>
      </div>

      {/* 5 Service Cards */}
      <div className="space-y-8">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              className="glass-card glass-card-hover p-8 sm:p-12 rounded-3xl relative overflow-hidden group"
            >
              {/* Giant Background Watermark Index */}
              <span className="absolute right-6 top-2 text-7xl sm:text-9xl font-black font-mono text-white/[0.03] select-none pointer-events-none group-hover:text-[#c22908]/[0.05] transition-colors duration-500">
                {service.indexStr}
              </span>

              {/* Top-right accent glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#c22908]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[#c22908]/15 transition-all duration-500" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                {/* Column 1: Number, Icon, Title, and Description */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#1f1f1f] to-[#121212] border border-white/10 group-hover:border-[#c22908]/50 flex items-center justify-center text-[#c22908] group-hover:scale-105 transition-all shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-[#c22908] font-bold tracking-widest uppercase block">
                        SERVICE {service.indexStr} // {service.badge}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-base text-white/75 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Highlights Checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {service.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-white/70">
                        <CheckCircle2 className="w-4 h-4 text-[#c22908] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 2: Technologies & CTA */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full bg-[#111111]/90 border border-white/10 rounded-2xl p-6 shadow-inner">
                  <div>
                    <h3 className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#c22908]" />
                      TECHNOLOGY STACK &amp; TOOLING
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-xl text-xs font-mono font-medium bg-white/[0.04] text-white/90 border border-white/10 hover:border-[#c22908]/50 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-4 border-t border-white/10">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.serviceParam)}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#c22908] to-[#991d03] hover:from-[#a52206] hover:to-[#801702] text-white text-xs font-bold uppercase tracking-widest transition-all shadow-md shadow-[#c22908]/25 group-hover:shadow-[#c22908]/45"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Discuss {service.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Consultation Banner */}
      <div className="mt-20 text-center p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-[#171717] via-[#121212] to-[#171717] border border-white/10 shadow-2xl relative overflow-hidden">
        <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">Have a Custom Technical Requirement?</h3>
        <p className="text-sm text-white/60 max-w-xl mx-auto mb-6">
          Whether you need an end-to-end fullstack prototype, performance optimization, or an AI-enabled user interface, let&apos;s build something impactful together.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#c22908] hover:bg-[#a52206] text-white text-xs font-bold uppercase tracking-widest transition-all shadow-[0_0_25px_rgba(194,41,8,0.4)]"
        >
          <span>Initiate Project Inquiry</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
