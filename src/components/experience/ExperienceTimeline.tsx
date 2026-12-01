"use client";

import React, { useState } from "react";
import { 
  Building2, 
  Calendar, 
  Award, 
  FileText, 
  CheckCircle2, 
  Sparkles, 
  Eye
} from "lucide-react";
import { PortfolioAsset } from "@/data/portfolioAssets";
import AssetPlaceholder from "@/components/media/AssetPlaceholder";
import DocumentViewerModal from "@/components/media/DocumentViewerModal";

export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  employmentType: string;
  duration: string;
  description: string;
  highlights?: string[];
  logoAsset: PortfolioAsset;
  certificateAsset?: PortfolioAsset;
  recommendationAsset?: PortfolioAsset;
  isCurrent?: boolean;
}

interface ExperienceTimelineProps {
  experiences: ExperienceItem[];
}

export default function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  const [selectedAsset, setSelectedAsset] = useState<PortfolioAsset | null>(null);

  return (
    <div className="relative">
      {/* Central timeline line */}
      <div className="hidden lg:block absolute left-8 top-8 bottom-8 w-[2px] bg-gradient-to-b from-[#c22908] via-white/15 to-white/5" />

      <div className="space-y-12">
        {experiences.map((exp, idx) => (
          <div
            key={exp.id}
            className="relative lg:pl-20 group"
          >
            {/* Timeline node icon */}
            <div className="hidden lg:flex absolute left-5 top-10 -translate-x-1/2 w-8 h-8 rounded-full bg-[#111111] border-2 border-[#c22908] items-center justify-center text-[#c22908] shadow-[0_0_15px_rgba(194,41,8,0.5)] group-hover:scale-110 transition-transform z-10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#c22908]" />
            </div>

            {/* Experience Card */}
            <div className="glass-card glass-card-hover p-6 sm:p-10 rounded-3xl relative overflow-hidden">
              {/* Subtle accent glow */}
              {exp.isCurrent && (
                <div className="absolute top-0 right-0 w-60 h-60 bg-[#c22908]/10 rounded-full blur-3xl pointer-events-none" />
              )}

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                {/* Column 1: Company Logo & Basic Meta */}
                <div className="md:col-span-4 flex flex-col space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/10 bg-[#161616] p-1.5 shrink-0 shadow-lg">
                      <AssetPlaceholder
                        asset={exp.logoAsset}
                        className="w-full h-full"
                        aspectRatioClass="aspect-square"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">
                        {exp.company}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/70">
                          {exp.employmentType}
                        </span>
                        {exp.isCurrent && (
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#c22908]/20 border border-[#c22908]/40 text-[#c22908]">
                            Active
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-white/50 pt-1">
                    <Calendar className="w-3.5 h-3.5 text-[#c22908]" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                {/* Column 2: Job Title & Description */}
                <div className="md:col-span-8 space-y-4">
                  <div className="border-b border-white/10 pb-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#c22908] font-bold block">
                      ROLE // 0{idx + 1}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-0.5">
                      {exp.position}
                    </h4>
                  </div>

                  <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Highlights if any */}
                  {exp.highlights && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {exp.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-white/70">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#c22908] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Document Viewers: Certificate & Letter of Recommendation */}
                  {(exp.certificateAsset || exp.recommendationAsset) && (
                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                      <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest mr-1">
                        VERIFIED CREDENTIALS:
                      </span>

                      {/* Certificate Button */}
                      {exp.certificateAsset && (
                        <button
                          type="button"
                          onClick={() => setSelectedAsset(exp.certificateAsset!)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-[#c22908]/20 border border-white/10 hover:border-[#c22908]/50 text-white text-xs font-mono font-medium transition-all group/btn"
                        >
                          <Award className="w-4 h-4 text-[#c22908] group-hover/btn:scale-110 transition-transform" />
                          <span>View Certificate</span>
                          <Eye className="w-3.5 h-3.5 opacity-50 group-hover/btn:opacity-100" />
                        </button>
                      )}

                      {/* Letter of Recommendation Button */}
                      {exp.recommendationAsset && (
                        <button
                          type="button"
                          onClick={() => setSelectedAsset(exp.recommendationAsset!)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-[#c22908]/20 border border-white/10 hover:border-[#c22908]/50 text-white text-xs font-mono font-medium transition-all group/btn"
                        >
                          <FileText className="w-4 h-4 text-[#c22908] group-hover/btn:scale-110 transition-transform" />
                          <span>View Recommendation</span>
                          <Eye className="w-3.5 h-3.5 opacity-50 group-hover/btn:opacity-100" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Professional Modal for Certificate or Recommendation */}
      <DocumentViewerModal
        asset={selectedAsset}
        onClose={() => setSelectedAsset(null)}
      />
    </div>
  );
}
