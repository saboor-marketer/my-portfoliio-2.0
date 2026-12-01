"use client";

import React, { useState } from "react";
import { PortfolioAsset } from "@/data/portfolioAssets";
import { 
  FileText, 
  Award, 
  User, 
  Monitor, 
  Building2, 
  GraduationCap, 
  Sparkles,
  Layers,
  Terminal
} from "lucide-react";

interface AssetPlaceholderProps {
  asset: PortfolioAsset;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  onClick?: () => void;
  showOriginalFilename?: boolean;
  aspectRatioClass?: string;
}

export default function AssetPlaceholder({
  asset,
  className = "",
  imageClassName = "",
  priority = false,
  onClick,
  showOriginalFilename = true,
  aspectRatioClass,
}: AssetPlaceholderProps) {
  const [imageError, setImageError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const hasValidSrc = Boolean(asset.src && !imageError);

  const getAspectRatioClass = () => {
    if (aspectRatioClass) return aspectRatioClass;
    if (asset.aspectRatio === "1:1") return "aspect-square";
    if (asset.aspectRatio === "16:10") return "aspect-[16/10]";
    if (asset.aspectRatio === "16:11") return "aspect-[16/11]";
    if (asset.aspectRatio === "4:3") return "aspect-[4/3]";
    if (asset.aspectRatio === "3:4") return "aspect-[3/4]";
    return "aspect-[16/10]";
  };

  const renderIcon = () => {
    switch (asset.category) {
      case "profile":
        return <User className="w-8 h-8 text-[#c22908]" />;
      case "project":
        return <Monitor className="w-8 h-8 text-[#c22908]" />;
      case "certificate":
        return <Award className="w-8 h-8 text-[#c22908]" />;
      case "recommendation":
        return <FileText className="w-8 h-8 text-[#c22908]" />;
      case "company-logo":
        return <Building2 className="w-6 h-6 text-[#c22908]" />;
      case "education":
        return <GraduationCap className="w-7 h-7 text-[#c22908]" />;
      default:
        return <Terminal className="w-8 h-8 text-[#c22908]" />;
    }
  };

  // Profile-specific circular presentation
  if (asset.category === "profile") {
    return (
      <div 
        onClick={onClick}
        className={`relative rounded-full overflow-hidden select-none group ${getAspectRatioClass()} ${className}`}
      >
        {hasValidSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset.src!}
            alt={asset.alt}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${imageClassName}`}
            onError={() => setImageError(true)}
            onLoad={() => setIsLoaded(true)}
            loading={priority ? "eager" : "lazy"}
          />
        ) : (
          <div className="w-full h-full rounded-full bg-gradient-to-b from-[#1c1c1c] via-[#141414] to-[#0a0a0a] border border-white/10 p-5 flex flex-col items-center justify-center text-center relative overflow-hidden">
            {/* Luminous radial glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(194,41,8,0.22),transparent_70%)]" />
            
            {/* Subtle grid lines */}
            <div className="absolute inset-0 opacity-20 bg-tech-dots pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#111111] border border-[#c22908]/50 flex items-center justify-center mb-2 shadow-[0_0_25px_rgba(194,41,8,0.35)]">
                <User className="w-7 h-7 text-[#c22908]" />
              </div>
              <span className="text-[9px] tracking-widest font-mono uppercase text-[#c22908] font-bold px-2 py-0.5 rounded-full bg-[#c22908]/15 border border-[#c22908]/30 mb-1">
                {asset.placeholderLabel}
              </span>
              <p className="text-xs font-semibold text-white/90 max-w-[140px] truncate">
                {asset.name}
              </p>
              {showOriginalFilename && (
                <span className="text-[9px] font-mono text-white/40 mt-1 max-w-[140px] truncate">
                  {asset.originalFilename}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Company logo presentation
  if (asset.category === "company-logo" || asset.category === "education") {
    return (
      <div 
        onClick={onClick}
        className={`relative overflow-hidden select-none flex items-center justify-center rounded-2xl bg-[#141414] border border-white/10 ${getAspectRatioClass()} ${className}`}
      >
        {hasValidSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset.src!}
            alt={asset.alt}
            className={`w-full h-full object-contain p-2.5 ${imageClassName}`}
            onError={() => setImageError(true)}
            onLoad={() => setIsLoaded(true)}
            loading={priority ? "eager" : "lazy"}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-gradient-to-br from-[#1a1a1a] via-[#141414] to-[#0e0e0e] relative">
            <div className="w-10 h-10 rounded-xl bg-[#111111] border border-white/10 flex items-center justify-center mb-1.5 shadow-inner">
              {renderIcon()}
            </div>
            <span className="text-[10px] font-mono tracking-wider text-[#c22908] font-semibold uppercase truncate max-w-full px-1">
              {asset.name.replace(" Logo", "")}
            </span>
            {showOriginalFilename && (
              <span className="text-[8px] font-mono text-white/40 truncate max-w-full mt-0.5">
                {asset.originalFilename}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  // Technical Studio & Blueprint Style for Projects, Certificates, Recommendations
  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#121212] select-none transition-all duration-300 group ${getAspectRatioClass()} ${className}`}
    >
      {hasValidSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset.src!}
          alt={asset.alt}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${imageClassName}`}
          onError={() => setImageError(true)}
          onLoad={() => setIsLoaded(true)}
          loading={priority ? "eager" : "lazy"}
        />
      ) : (
        <div className="w-full h-full flex flex-col justify-between p-5 bg-gradient-to-br from-[#161616] via-[#111111] to-[#0a0a0a] relative overflow-hidden">
          {/* Engineering grid and ambient lighting */}
          <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />
          <div className="absolute top-0 right-0 w-52 h-52 bg-[#c22908]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Architectural Corner Crosshairs */}
          <span className="absolute top-2 left-2 text-[10px] font-mono text-white/20 select-none">⌜</span>
          <span className="absolute top-2 right-2 text-[10px] font-mono text-white/20 select-none">⌝</span>
          <span className="absolute bottom-2 left-2 text-[10px] font-mono text-white/20 select-none">⌞</span>
          <span className="absolute bottom-2 right-2 text-[10px] font-mono text-white/20 select-none">⌟</span>

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/5 pb-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-[#c22908] shadow-[0_0_8px_#c22908]" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#c22908] font-bold truncate">
                {asset.placeholderLabel}
              </span>
            </div>
            <span className="text-[10px] font-mono text-white/40 shrink-0 px-2 py-0.5 rounded bg-white/5 border border-white/5">
              {asset.aspectRatio}
            </span>
          </div>

          {/* Center Graphic */}
          <div className="relative z-10 my-auto py-2 flex flex-col items-center text-center">
            <div className="w-13 h-13 rounded-2xl bg-[#141414] border border-white/10 group-hover:border-[#c22908]/60 flex items-center justify-center shadow-xl transition-all duration-300 mb-2.5 group-hover:scale-105">
              {renderIcon()}
            </div>
            <h4 className="text-sm sm:text-base font-bold text-white tracking-tight max-w-[90%] leading-tight mb-1">
              {asset.name}
            </h4>
            <p className="text-[11px] text-white/55 max-w-[85%] line-clamp-2 leading-relaxed">
              {asset.purpose}
            </p>
          </div>

          {/* Technical Metadata Footer */}
          <div className="relative z-10 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-white/40">
            <span className="flex items-center gap-1.5 text-white/50">
              <Sparkles className="w-3 h-3 text-[#c22908]" />
              ASSET REGISTRY
            </span>
            {showOriginalFilename && (
              <span className="text-white/70 bg-black/60 px-2.5 py-0.5 rounded border border-white/10 truncate max-w-[190px] font-mono">
                {asset.originalFilename}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
