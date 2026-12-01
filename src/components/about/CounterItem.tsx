"use client";

import React, { useEffect, useState } from "react";

interface CounterItemProps {
  value: number;
  suffix?: string;
  label: string;
  description?: string;
  highlightIndex?: string;
}

export default function CounterItem({
  value,
  suffix = "",
  label,
  description,
  highlightIndex,
}: CounterItemProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1600;
    const steps = 40;
    const increment = value / steps;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="glass-card glass-card-hover p-6 sm:p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between group">
      {/* Background radial glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#c22908]/10 rounded-full blur-2xl group-hover:bg-[#c22908]/20 transition-all pointer-events-none" />

      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-mono tracking-widest uppercase text-white/40">
            {highlightIndex || "// METRIC"}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#c22908]" />
        </div>

        <div className="flex items-baseline gap-1">
          <span className="text-5xl sm:text-6xl font-black text-white group-hover:text-white transition-colors font-mono tracking-tight">
            {count}
          </span>
          <span className="text-3xl sm:text-4xl font-extrabold text-[#c22908]">
            {suffix}
          </span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/10">
        <h4 className="text-base font-bold text-white tracking-tight">{label}</h4>
        {description && (
          <p className="text-xs text-white/50 mt-1 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
