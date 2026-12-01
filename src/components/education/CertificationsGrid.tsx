"use client";

import React, { useState } from "react";
import { Award, Eye, Sparkles } from "lucide-react";
import { PortfolioAsset } from "@/data/portfolioAssets";
import AssetPlaceholder from "@/components/media/AssetPlaceholder";
import DocumentViewerModal from "@/components/media/DocumentViewerModal";

interface CertificationsGridProps {
  certificates: PortfolioAsset[];
}

export default function CertificationsGrid({ certificates }: CertificationsGridProps) {
  const [selectedCert, setSelectedCert] = useState<PortfolioAsset | null>(null);

  return (
    <div>
      {/* 20 Certificates Grid as Obsidian Collectible Plaques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {certificates.map((cert, index) => (
          <div
            key={cert.name}
            onClick={() => setSelectedCert(cert)}
            className="group cursor-pointer rounded-3xl bg-gradient-to-b from-[#181818] via-[#121212] to-[#0d0d0d] border border-white/10 hover:border-[#c22908]/70 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(194,41,8,0.2)] flex flex-col justify-between relative overflow-hidden"
          >
            {/* Corner Crosshair */}
            <span className="absolute top-2.5 right-3 text-[9px] font-mono text-white/20 select-none">
              ⌜ #{index + 1 < 10 ? `0${index + 1}` : index + 1} ⌝
            </span>

            {/* Top Thumbnail using AssetPlaceholder */}
            <div className="relative rounded-2xl overflow-hidden mb-4 border border-white/5 bg-[#141414] shadow-md">
              <AssetPlaceholder
                asset={cert}
                className="w-full aspect-[16/11]"
                showOriginalFilename={false}
              />
              {/* Hover overlay hint */}
              <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-mono">
                <Eye className="w-4 h-4 text-[#c22908]" />
                <span className="font-bold">Inspect Plaque</span>
              </div>
            </div>

            {/* Certificate Meta */}
            <div>
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50 mb-1.5">
                <span className="text-[#c22908] font-bold tracking-wider">
                  ANTHROPIC CLAUDE
                </span>
                <span className="text-white/40">VERIFIED</span>
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-white transition-colors leading-snug line-clamp-2">
                {cert.name}
              </h4>
              <p className="text-[10px] font-mono text-white/40 mt-1.5 truncate">
                {cert.originalFilename}
              </p>
            </div>

            {/* Card Footer Button */}
            <div className="mt-5 pt-3.5 border-t border-white/5 flex items-center justify-between text-xs text-white/60">
              <span className="flex items-center gap-1.5 text-[11px] font-mono">
                <Award className="w-3.5 h-3.5 text-[#c22908]" />
                Credential
              </span>
              <span className="text-[11px] font-mono text-[#c22908] group-hover:underline flex items-center gap-1 font-semibold">
                Inspect <Eye className="w-3 h-3" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Document Viewer Lightbox */}
      <DocumentViewerModal
        asset={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </div>
  );
}
