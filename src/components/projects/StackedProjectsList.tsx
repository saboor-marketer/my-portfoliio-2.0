"use client";

import React, { useState } from "react";
import { 
  ExternalLink, 
  Sparkles, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Layers, 
  Star,
  Terminal,
  Activity
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import AssetPlaceholder from "@/components/media/AssetPlaceholder";
import { PortfolioAsset } from "@/data/portfolioAssets";

export interface ProjectData {
  id: string;
  isFeatured?: boolean;
  title: string;
  category: string;
  asset: PortfolioAsset;
  description: string;
  features: string[];
  techStack: string[];
  liveDemoUrl: string;
  githubUrl?: string;
  stuntPhases?: Array<{
    phase: string;
    duration: string;
    rotation: string;
    altitude: string;
  }>;
  stateMachineSteps?: string[];
}

interface StackedProjectsListProps {
  projects: ProjectData[];
}

export default function StackedProjectsList({ projects }: StackedProjectsListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(projects[0]?.id || null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-12 lg:space-y-16">
      {projects.map((project, index) => {
        const isExpanded = expandedId === project.id;
        const topOffset = 84 + index * 12;

        return (
          <div
            key={project.id}
            id={project.id}
            style={{ top: `${topOffset}px` }}
            className={`sticky transition-all duration-300 rounded-3xl bg-[#111111]/95 border ${
              project.isFeatured
                ? "border-[#c22908]/60 shadow-[0_20px_50px_rgba(194,41,8,0.25)]"
                : "border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
            } overflow-hidden backdrop-blur-2xl`}
          >
            {/* Project Header Bar */}
            <div className="p-6 sm:p-8 border-b border-white/10 bg-gradient-to-r from-[#171717] via-[#131313] to-[#171717] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono font-black px-3 py-1.5 rounded-xl bg-black/60 text-[#c22908] border border-white/10">
                  0{index + 1} // 0{projects.length}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                      {project.category}
                    </span>
                    {project.isFeatured && (
                      <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#c22908] text-white shadow-sm">
                        <Star className="w-2.5 h-2.5 fill-white" />
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-0.5">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5 ml-auto">
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#c22908] hover:bg-[#a52206] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-[#c22908]/30 hover:shadow-[#c22908]/50 hover:-translate-y-0.5"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href="https://www.github.com/saboor-marketer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-medium transition-colors"
                  title="View Developer GitHub Profile"
                >
                  <GitHubIcon className="w-4 h-4 text-white/80" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>

                <button
                  onClick={() => toggleExpand(project.id)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors"
                  aria-label={isExpanded ? "Collapse project details" : "Expand project details"}
                >
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Main Project Content Body */}
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left: Project Image Frame */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl group">
                    <AssetPlaceholder
                      asset={project.asset}
                      className="w-full aspect-[16/10]"
                      imageClassName="w-full h-full object-cover"
                    />
                  </div>

                  {/* Tech Stack Pills */}
                  <div>
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-2">
                      // TECHNOLOGY STACK
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-white/80 border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Project Description & Key Highlights */}
                <div className="lg:col-span-6 space-y-4">
                  <div>
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#c22908] font-bold mb-2">
                      // ARCHITECTURAL OVERVIEW
                    </h4>
                    <p className="text-sm sm:text-base text-white/75 leading-relaxed whitespace-pre-line">
                      {project.description}
                    </p>
                  </div>

                  {/* Roadster Specific: Stunt Table & State Machine */}
                  {project.stuntPhases && (
                    <div className="pt-2 space-y-3">
                      <h5 className="text-[10px] font-mono uppercase tracking-widest text-white/50 font-bold">
                        Stunt Timeline (5.90s at 1.00× Tempo)
                      </h5>
                      <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/50">
                        <table className="w-full text-left text-xs font-mono">
                          <thead className="bg-white/5 text-white/50 border-b border-white/10">
                            <tr>
                              <th className="p-2.5">Phase</th>
                              <th className="p-2.5">Duration</th>
                              <th className="p-2.5">Rotation</th>
                              <th className="p-2.5">Altitude</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5 text-white/80">
                            {project.stuntPhases.map((phase) => (
                              <tr key={phase.phase}>
                                <td className="p-2.5 font-bold text-[#c22908]">{phase.phase}</td>
                                <td className="p-2.5">{phase.duration}</td>
                                <td className="p-2.5">{phase.rotation}</td>
                                <td className="p-2.5">{phase.altitude}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {project.stateMachineSteps && (
                        <div>
                          <span className="text-[10px] font-mono text-white/40 block mb-1">
                            Deterministic State Machine:
                          </span>
                          <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono text-white/70">
                            {project.stateMachineSteps.map((step, idx) => (
                              <span key={idx} className="flex items-center gap-1">
                                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">
                                  {step}
                                </span>
                                {idx < project.stateMachineSteps!.length - 1 && (
                                  <span className="text-[#c22908]">→</span>
                                )}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Expandable Key Features */}
                  <div>
                    <button
                      onClick={() => toggleExpand(project.id)}
                      className="inline-flex items-center gap-2 text-xs font-mono text-[#c22908] hover:text-white font-bold transition-colors mt-2"
                    >
                      <span>{isExpanded ? "Hide Technical Features" : "View Comprehensive Feature List"}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-white/10 animate-in fade-in duration-300">
                        <h5 className="text-[10px] font-mono uppercase tracking-widest text-white/45 mb-3">
                          Verified Implemented Features
                        </h5>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {project.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-white/70">
                              <Check className="w-3.5 h-3.5 text-[#c22908] shrink-0 mt-0.5" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
