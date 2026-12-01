"use client";

import React, { useState, useEffect } from "react";
import { 
  X, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Download, 
  FileText, 
  Award,
  Sparkles,
  ExternalLink
} from "lucide-react";
import { PortfolioAsset } from "@/data/portfolioAssets";
import AssetPlaceholder from "@/components/media/AssetPlaceholder";

interface DocumentViewerModalProps {
  asset: PortfolioAsset | null;
  onClose: () => void;
}

export default function DocumentViewerModal({
  asset,
  onClose,
}: DocumentViewerModalProps) {
  const [zoom, setZoom] = useState(1);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Lock body scroll when modal open
    const [prevAsset, setPrevAsset] = useState(asset);

if (asset !== prevAsset) {
  setPrevAsset(asset);
  if (asset) {
    setZoom(1);
  }
}

useEffect(() => {
  if (asset) {
    document.body.style.overflow = "hidden";
  }
  return () => {
    document.body.style.overflow = "unset";
  };
}, [asset]);
 

  if (!asset) return null;

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.75));
  const handleResetZoom = () => setZoom(1);

  const isCertificate = asset.category === "certificate";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label={asset.name}
    >
      {/* Backdrop clickable */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Dialog Card */}
      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#141414] border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10 bg-[#181818]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#c22908]/15 border border-[#c22908]/30 flex items-center justify-center text-[#c22908] shrink-0">
              {isCertificate ? <Award className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#c22908] font-bold block">
                {asset.placeholderLabel}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white truncate">
                {asset.name}
              </h3>
            </div>
          </div>

          {/* Controls: Zoom, Download, Close */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 bg-white/5 border border-white/10 rounded-lg p-1">
              <button
                onClick={handleZoomOut}
                disabled={zoom <= 0.75}
                className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white disabled:opacity-40 transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-white/60 px-1.5 min-w-[45px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={handleZoomIn}
                disabled={zoom >= 2.5}
                className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white disabled:opacity-40 transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={handleResetZoom}
                className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                title="Reset Zoom"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Download button if real file is available */}
            {asset.src ? (
              <a
                href={asset.src}
                download={asset.originalFilename}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#c22908] hover:bg-[#a52206] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download</span>
              </a>
            ) : (
              <span 
                className="text-[10px] font-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-white/40 hidden sm:inline"
                title="Original file will be downloadable once uploaded to the asset registry"
              >
                Pending Registry File
              </span>
            )}

            {/* Close button */}
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-white/80 hover:text-white transition-colors ml-1"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body / Document Preview Area */}
        <div className="flex-grow overflow-auto p-4 sm:p-8 flex items-center justify-center bg-[#0d0d0d] min-h-[350px] sm:min-h-[480px]">
          <div
            style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
            className="transition-transform duration-200 max-w-full w-full max-h-full flex items-center justify-center"
          >
            <div className="w-full max-w-2xl shadow-2xl rounded-xl overflow-hidden border border-white/15">
              <AssetPlaceholder
                asset={asset}
                className="w-full"
                showOriginalFilename={true}
              />
            </div>
          </div>
        </div>

        {/* Modal Footer Info */}
        <div className="p-3.5 sm:p-4 border-t border-white/10 bg-[#141414] flex flex-wrap items-center justify-between text-xs text-white/50 gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] text-white/70">
              Original Filename: <code className="text-[#c22908]">{asset.originalFilename}</code>
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-mono text-white/40">
            <span>Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/80">ESC</kbd> to close</span>
          </div>
        </div>
      </div>
    </div>
  );
}
