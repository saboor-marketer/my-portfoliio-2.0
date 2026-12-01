"use client";

import React from "react";
import {
  Html5Icon,
  Css3Icon,
  JavaScriptIcon,
  TypeScriptIcon,
  ReactIcon,
  NextJsIcon,
  TailwindIcon,
  ViteIcon,
  BootstrapIcon,
  GitHubIcon,
  VercelIcon,
} from "@/components/icons/BrandIcons";

interface TechItem {
  name: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TECHNOLOGIES: TechItem[] = [
  { name: "HTML5", category: "Core Markup", icon: Html5Icon },
  { name: "CSS3", category: "Styling Architecture", icon: Css3Icon },
  { name: "JavaScript ES6+", category: "Core Language", icon: JavaScriptIcon },
  { name: "Bootstrap", category: "Responsive Grid", icon: BootstrapIcon },
  { name: "React.js", category: "UI Library", icon: ReactIcon },
  { name: "Next.js", category: "Fullstack Framework", icon: NextJsIcon },
  { name: "Tailwind CSS", category: "Utility System", icon: TailwindIcon },
  { name: "Vite", category: "Build Engine", icon: ViteIcon },
  { name: "TypeScript", category: "Strict Typing", icon: TypeScriptIcon },
  { name: "GitHub", category: "Version Control", icon: GitHubIcon },
  { name: "Vercel", category: "Edge Cloud", icon: VercelIcon },
];

export default function TechMarquee() {
  const loopList = [...TECHNOLOGIES, ...TECHNOLOGIES, ...TECHNOLOGIES];

  return (
    <div className="w-full py-12 border-y border-white/10 bg-[#090909]/90 relative overflow-hidden select-none">
      {/* Edge gradient fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-l from-[#0d0d0d] via-[#0d0d0d]/80 to-transparent z-10 pointer-events-none" />

      {/* Marquee label */}
      <div className="text-center mb-6">
        <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-white/45 px-3.5 py-1 rounded-full bg-white/[0.03] border border-white/10 inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c22908] shadow-[0_0_6px_#c22908]" />
          PRODUCTION TOOLCHAIN &amp; FRAMEWORKS
        </span>
      </div>

      {/* Infinite track */}
      <div className="flex overflow-hidden">
        <div className="animate-marquee flex items-center gap-6 sm:gap-8">
          {loopList.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <div
                key={`${tech.name}-${idx}`}
                className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/[0.02] hover:bg-white/[0.07] border border-white/10 hover:border-[#c22908]/50 transition-all duration-300 group shrink-0 cursor-default"
              >
                <div className="w-8 h-8 rounded-xl bg-[#141414] border border-white/10 flex items-center justify-center text-white/70 group-hover:text-[#c22908] group-hover:scale-110 transition-all duration-300 shadow-inner">
                  <Icon className="w-4 h-4 text-current" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white/90 tracking-tight group-hover:text-white transition-colors whitespace-nowrap">
                    {tech.name}
                  </span>
                  <span className="text-[9px] font-mono text-white/40 tracking-wider">
                    {tech.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
