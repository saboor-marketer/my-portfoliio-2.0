"use client";

import React, { useEffect, useState } from "react";
import {
  Html5Icon,
  Css3Icon,
  JavaScriptIcon,
  TypeScriptIcon,
  ReactIcon,
  TailwindIcon,
} from "@/components/icons/BrandIcons";
import { Code2 } from "lucide-react";

export type SkillIconKey = "html5" | "javascript" | "typescript" | "react" | "tailwind";

interface SkillProgressBarProps {
  name: string;
  percentage: number;
  iconKey: SkillIconKey;
  tag?: string;
  metricId?: string;
}

export default function SkillProgressBar({
  name,
  percentage,
  iconKey,
  tag,
  metricId,
}: SkillProgressBarProps) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(percentage);
    }, 150);
    return () => clearTimeout(timer);
  }, [percentage]);

  const renderIcon = () => {
    switch (iconKey) {
      case "html5":
        return <Html5Icon className="w-4 h-4 text-current" />;
      case "javascript":
        return <JavaScriptIcon className="w-4 h-4 text-current" />;
      case "typescript":
        return <TypeScriptIcon className="w-4 h-4 text-current" />;
      case "react":
        return <ReactIcon className="w-4 h-4 text-current" />;
      case "tailwind":
        return <TailwindIcon className="w-4 h-4 text-current" />;
      default:
        return <Code2 className="w-4 h-4 text-current" />;
    }
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#141414] border border-white/10 hover:border-[#c22908]/50 transition-all duration-300 group shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-white/80 group-hover:text-[#c22908] group-hover:border-[#c22908]/40 transition-colors shadow-inner">
            {renderIcon()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white tracking-tight">
                {name}
              </span>
              {tag && (
                <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/5 text-white/50">
                  {tag}
                </span>
              )}
            </div>
            {metricId && (
              <span className="text-[9px] font-mono text-white/35 block">
                {metricId}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-baseline gap-1">
          <span className="text-lg font-mono font-black text-white group-hover:text-[#c22908] transition-colors">
            {percentage}
          </span>
          <span className="text-xs font-mono text-[#c22908] font-bold">%</span>
        </div>
      </div>

      {/* Segmented High-Tech Progress Track */}
      <div className="w-full h-2.5 rounded-full bg-[#1e1e1e] overflow-hidden p-[2px] relative border border-white/5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#881c05] via-[#c22908] to-[#ff4a22] transition-all duration-1000 ease-out shadow-[0_0_12px_rgba(194,41,8,0.6)]"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
