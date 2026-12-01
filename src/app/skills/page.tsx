import React from "react";
import Link from "next/link";
import { 
  Sparkles, 
  ArrowRight, 
  Code2, 
  Cpu, 
  Terminal,
  Activity,
  Layers
} from "lucide-react";
import SkillProgressBar from "@/components/skills/SkillProgressBar";

export const metadata = {
  title: "Skills & Technical Stack | Abdul Saboor Younas",
  description:
    "Explore the technical skill dashboard of Abdul Saboor Younas, including HTML5/CSS3, JavaScript ES6+, TypeScript, React/Next.js, and specialized developer tools.",
};

interface TechBadge {
  name: string;
  category: string;
  isSpecialEmphasis: boolean;
  description?: string;
  tagIndex?: string;
}

const ALL_TECHNOLOGIES: TechBadge[] = [
  // Special emphasis 9 items
  { name: "HTML5", category: "Core Web", isSpecialEmphasis: true, tagIndex: "01", description: "Semantic markup, modern media APIs, accessible web storage structures" },
  { name: "CSS3", category: "Styling Architecture", isSpecialEmphasis: true, tagIndex: "02", description: "Modern Flexbox, CSS Grid, keyframes, custom properties & fluid typography" },
  { name: "JavaScript ES6+", category: "Core Engine", isSpecialEmphasis: true, tagIndex: "03", description: "Async/await pipelines, closures, event loop, modern functional paradigms" },
  { name: "WCAG", category: "Accessibility Standards", isSpecialEmphasis: true, tagIndex: "04", description: "WCAG 2.1 AA compliance, ARIA attributes, focus traps & screen-reader fidelity" },
  { name: "Vercel", category: "Edge Cloud Platform", isSpecialEmphasis: true, tagIndex: "05", description: "Edge functions, continuous automated previews, global CDN delivery" },
  { name: "GitHub", category: "Version Control", isSpecialEmphasis: true, tagIndex: "06", description: "Git branch workflows, PR reviews, trunk-based releases, version management" },
  { name: "Netlify", category: "Hosting & Serverless", isSpecialEmphasis: true, tagIndex: "07", description: "Serverless edge networks, form handlers, automated build continuous pipelines" },
  { name: "Figma", category: "Design Hand-off", isSpecialEmphasis: true, tagIndex: "08", description: "Pixel-accurate UI translation, design token conversion, interactive auto-layouts" },
  { name: "VS Code", category: "Developer Environment", isSpecialEmphasis: true, tagIndex: "09", description: "Extensible workspace, profilers, ESLint integrations, debugging tools" },

  // Remaining technologies
  { name: "React.js", category: "Frontend Library", isSpecialEmphasis: false, description: "Component lifecycle, Hooks, custom state flows" },
  { name: "Next.js", category: "React Framework", isSpecialEmphasis: false, description: "App Router, SSR, SSG, route handlers, metadata" },
  { name: "TypeScript", category: "Typed Language", isSpecialEmphasis: false, description: "Interfaces, generics, type guards, strict typing" },
  { name: "Tailwind CSS", category: "CSS Utility", isSpecialEmphasis: false, description: "Utility-first design systems, responsive variants" },
  { name: "Bootstrap", category: "UI Framework", isSpecialEmphasis: false, description: "Responsive grid layouts, rapid interface scaffolding" },
  { name: "Git", category: "VCS", isSpecialEmphasis: false, description: "Branching, rebase, merge conflicts resolution" },
  { name: "APIs", category: "Integration", isSpecialEmphasis: false, description: "REST, GraphQL, Open-Meteo, reverse-geocoding, Claude API" },
  { name: "Framer Motion", category: "Animation", isSpecialEmphasis: false, description: "Spring physics, layout animations, exit transitions" },
  { name: "Vanilla JavaScript", category: "DOM Scripting", isSpecialEmphasis: false, description: "Raw DOM manipulation, custom event dispatching" },
];

export default function SkillsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Top Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#c22908] font-bold px-3.5 py-1.5 rounded-full bg-[#c22908]/15 border border-[#c22908]/30 inline-flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-[#c22908]" />
          TELEMETRY &amp; TOOLING
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mt-4">
          Skills &amp; Capabilities
        </h1>
        <p className="text-white/60 text-base sm:text-lg mt-3 leading-relaxed">
          A quantitative evaluation of core frontend competencies, browser standards, and production tooling.
        </p>
      </div>

      {/* Two-Column Grid on Desktop, Single-Column on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Grid 1: Frontend Development Skills with Animated Progress Bars */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#c22908]/12 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#c22908] font-bold">
                  GRID 01 // BENCHMARK
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-0.5">
                  Frontend Development Skills
                </h2>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[#c22908]">
                <Code2 className="w-5 h-5" />
              </div>
            </div>

            <p className="text-xs text-white/60 mb-6 leading-relaxed">
              Assessed across 100+ projects and 5 real-world internships, prioritizing performance, code structure, and pixel fidelity.
            </p>

            {/* Exactly the 5 progress bars required */}
            <div className="space-y-4">
              <SkillProgressBar
                name="HTML5 / CSS3"
                percentage={90}
                iconKey="html5"
                tag="Semantic & Responsive"
                metricId="METRIC // 01"
              />
              <SkillProgressBar
                name="JavaScript ES6+"
                percentage={89}
                iconKey="javascript"
                tag="Core Language"
                metricId="METRIC // 02"
              />
              <SkillProgressBar
                name="TypeScript"
                percentage={83}
                iconKey="typescript"
                tag="Strict Types"
                metricId="METRIC // 03"
              />
              <SkillProgressBar
                name="React.js / Next.js"
                percentage={85}
                iconKey="react"
                tag="App Router & Hooks"
                metricId="METRIC // 04"
              />
              <SkillProgressBar
                name="Tailwind CSS"
                percentage={87}
                iconKey="tailwind"
                tag="Design Systems"
                metricId="METRIC // 05"
              />
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/50">
              <span>Overall Average: 86.8%</span>
              <span className="text-[#c22908] font-bold">Production Ready</span>
            </div>
          </div>
        </div>

        {/* Grid 2: All Technologies Used */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-card p-6 sm:p-8 rounded-3xl">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#c22908] font-bold">
                  GRID 02 // ECOSYSTEM
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-0.5">
                  All Technologies &amp; Tools
                </h2>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[#c22908]">
                <Cpu className="w-5 h-5" />
              </div>
            </div>

            <p className="text-xs text-white/60 mb-6 leading-relaxed">
              Complete production toolchain. The 9 highlighted cards feature high-contrast badges and crimson hairline borders signifying primary focus.
            </p>

            {/* Visual Grid of All Technologies with Special Emphasis */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ALL_TECHNOLOGIES.map((tech) => (
                <div
                  key={tech.name}
                  className={`p-4 rounded-2xl transition-all duration-300 relative ${
                    tech.isSpecialEmphasis
                      ? "bg-gradient-to-br from-[#1e1514] via-[#141212] to-[#0e0e0e] border border-[#c22908]/60 shadow-[0_0_20px_rgba(194,41,8,0.18)] hover:border-[#c22908]"
                      : "bg-[#141414] border border-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white tracking-tight">
                        {tech.name}
                      </span>
                      {tech.isSpecialEmphasis && (
                        <span className="text-[8px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded-full bg-[#c22908] text-white font-bold">
                          Core Focus
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-white/40 shrink-0">
                      {tech.category}
                    </span>
                  </div>
                  {tech.description && (
                    <p className="text-xs text-white/55 mt-2 leading-relaxed">
                      {tech.description}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom Callout */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-white/60 font-mono">
                Looking for practical implementations of these technologies?
              </span>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#c22908] hover:text-white transition-colors"
              >
                <span>View 6 Production Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
