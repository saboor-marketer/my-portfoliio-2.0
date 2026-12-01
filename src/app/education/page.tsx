import React from "react";
import Link from "next/link";
import { 
  GraduationCap, 
  Award, 
  Sparkles, 
  Calendar, 
  Building2,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { portfolioAssets, PortfolioAsset } from "@/data/portfolioAssets";
import AssetPlaceholder from "@/components/media/AssetPlaceholder";
import CertificationsGrid from "@/components/education/CertificationsGrid";

export const metadata = {
  title: "Education & Certifications | Abdul Saboor Younas",
  description:
    "Education background and 20 Anthropic Claude certifications achieved by Abdul Saboor Younas, BS in Data Science at Virtual University of Pakistan.",
};

const ANTHROPIC_CERTS: PortfolioAsset[] = [
  portfolioAssets.certifications.aiCapabilitiesLimitations,
  portfolioAssets.certifications.aiFluencyBuilders,
  portfolioAssets.certifications.aiFluencyEducators,
  portfolioAssets.certifications.aiFluencyNonprofits,
  portfolioAssets.certifications.aiFluencySmallBusinesses,
  portfolioAssets.certifications.aiFluencyStudents,
  portfolioAssets.certifications.aiFluency,
  portfolioAssets.certifications.buildingClaudeAPI,
  portfolioAssets.certifications.claudeCode101,
  portfolioAssets.certifications.claudeCodeInAction,
  portfolioAssets.certifications.claudeGoogleCloud,
  portfolioAssets.certifications.claudePlatform101,
  portfolioAssets.certifications.claudeAmazonBedrock,
  portfolioAssets.certifications.claude101,
  portfolioAssets.certifications.introductionAgentSkills,
  portfolioAssets.certifications.introductionClaudeCowork,
  portfolioAssets.certifications.introductionMCP,
  portfolioAssets.certifications.introductionSubagents,
  portfolioAssets.certifications.mcpAdvancedTopics,
  portfolioAssets.certifications.teachingAIFluency,
];

export default function EducationPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#c22908] font-bold px-3.5 py-1.5 rounded-full bg-[#c22908]/15 border border-[#c22908]/30 inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#c22908]" />
          ACADEMIC &amp; SPECIALIZED CERTIFICATIONS
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mt-4">
          Education &amp; Certifications
        </h1>
        <p className="text-white/60 text-base sm:text-lg mt-3 leading-relaxed">
          Higher education in Data Science combined with 20 specialized Anthropic certifications covering Claude AI architecture, model context protocol, and autonomous agent skills.
        </p>
      </div>

      {/* SECTION 1: Formal Education */}
      <div className="mb-20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-[#c22908]/15 border border-[#c22908]/30 flex items-center justify-center text-[#c22908]">
            <GraduationCap className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            Higher Education
          </h2>
        </div>

        <div className="glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Institution Logo / Emblem */}
            <div className="md:col-span-3 flex justify-center md:justify-start">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#181818] border border-white/10 p-2.5 overflow-hidden shadow-xl flex items-center justify-center">
                <AssetPlaceholder
                  asset={portfolioAssets.education.vu.logo}
                  className="w-full h-full"
                  aspectRatioClass="aspect-square"
                />
              </div>
            </div>

            {/* Degree Information */}
            <div className="md:col-span-9 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-[#c22908]/20 border border-[#c22908]/40 text-[#c22908] font-bold uppercase tracking-wider">
                    Undergraduate Degree
                  </span>
                  <span className="text-xs font-mono text-white/50 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#c22908]" />
                    2024 – Present
                  </span>
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80">
                  Currently Enrolled
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Bachelor of Science (BS) in Data Science
              </h3>

              <div className="flex items-center gap-2 text-base text-white/80">
                <Building2 className="w-4 h-4 text-[#c22908]" />
                <span className="font-semibold">Virtual University of Pakistan</span>
                <span className="text-white/40">·</span>
                <span className="text-white/60">Department of Data Science</span>
              </div>

              <p className="text-sm text-white/70 leading-relaxed pt-2">
                Specialized in foundational computational algorithms, statistical data analysis, machine learning fundamentals, and data structures. Combining rigorous data science principles with modern frontend AI application engineering.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <CheckCircle2 className="w-4 h-4 text-[#c22908]" />
                  <span>Statistical Modeling &amp; Logic</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <CheckCircle2 className="w-4 h-4 text-[#c22908]" />
                  <span>Algorithm Design &amp; Python</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <CheckCircle2 className="w-4 h-4 text-[#c22908]" />
                  <span>Data Pipelines &amp; Analytics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: Anthropic Certifications — Claude */}
      <div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#c22908] font-bold">
              <Award className="w-3.5 h-3.5" />
              ANTHROPIC CERTIFIED
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
              Anthropic Certifications — Claude
            </h2>
            <p className="text-sm text-white/60 mt-1">
              All 20 verified certifications achieved across Anthropic Claude capabilities, API integrations, and Model Context Protocol.
            </p>
          </div>

          <div className="px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10 text-xs font-mono text-white/80 shrink-0">
            <span className="text-[#c22908] font-bold font-mono text-sm mr-1">20 / 20</span>
            Certificates Verified
          </div>
        </div>

        {/* Responsive Grid with Clickable Modals */}
        <CertificationsGrid certificates={ANTHROPIC_CERTS} />
      </div>

      {/* Bottom CTA */}
      <div className="mt-20 text-center p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-[#171717] via-[#121212] to-[#171717] border border-white/10 shadow-2xl">
        <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">Ready to leverage certified AI expertise?</h3>
        <p className="text-sm text-white/60 max-w-xl mx-auto mb-6">
          Connect with Abdul Saboor Younas to integrate Claude-assisted workflows and production AI into your frontend applications.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#c22908] hover:bg-[#a52206] text-white text-xs font-bold uppercase tracking-widest transition-all shadow-[0_0_25px_rgba(194,41,8,0.4)]"
        >
          <span>Get In Touch</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
