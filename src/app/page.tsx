import React from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Sparkles, 
  Award, 
  Layers, 
  ExternalLink,
  ShieldCheck,
  Zap,
  Code2,
  Users,
  Compass,
  Cpu
} from "lucide-react";
import { portfolioAssets } from "@/data/portfolioAssets";
import AssetPlaceholder from "@/components/media/AssetPlaceholder";
import TechMarquee from "@/components/home/TechMarquee";

export const metadata = {
  title: "Abdul Saboor Younas | Frontend AI Engineer & Founder @SKA Community",
  description:
    "Building web experiences that drive real impact with REACT & AI. Portfolio of Abdul Saboor Younas — Frontend AI Engineer and Founder & CEO of SKA Community.",
};

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Dynamic atmospheric mesh background */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(194,41,8,0.22),transparent_65%)] pointer-events-none -z-10" />
      <div className="absolute top-[250px] left-[-150px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,255,255,0.03),transparent_70%)] pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Typography, Badges, CTAs */}
          <div className="lg:col-span-7 flex flex-col space-y-7 text-center lg:text-left">
            
            {/* Top Status & Role Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wide bg-gradient-to-r from-[#c22908]/20 via-[#c22908]/10 to-transparent border border-[#c22908]/40 text-white shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#c22908]" />
                Frontend AI-Engineer
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wide bg-white/[0.04] border border-white/10 text-white/80">
                <Users className="w-3.5 h-3.5 text-[#c22908]" />
                Founder &amp; CEO @SKA Community
              </span>
            </div>

            {/* Name & Main Headline */}
            <div>
              <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-[#c22908] font-black mb-3">
                // ABDUL SABOOR YOUNAS
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight leading-[1.05]">
                Building web experiences that drive real impact with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#c22908] inline-block">
                  REACT &amp; AI.
                </span>
              </h1>
            </div>

            {/* Short Introduction Paragraph */}
            <p className="text-base sm:text-lg text-white/70 leading-relaxed font-normal max-w-2xl mx-auto lg:mx-0">
              I&apos;m Abdul Saboor Younas, a Frontend AI Engineer passionate about building high-performance, accessible, and visually engaging web experiences. I combine modern frontend technologies with AI-powered development workflows to transform ideas into impactful digital products. As the Founder &amp; CEO of SKA Community, I also believe in helping aspiring developers learn, share, and grow.
            </p>

            {/* Hero Buttons: EXACTLY the two specified buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#c22908] via-[#e0340d] to-[#c22908] hover:from-[#a52206] hover:to-[#881c05] text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-[0_0_30px_rgba(194,41,8,0.45)] hover:shadow-[0_0_45px_rgba(194,41,8,0.7)] hover:-translate-y-0.5 focus:outline-none"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-white/30 text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 focus:outline-none"
              >
                <span>Let&apos;s Connect</span>
                <ExternalLink className="w-4 h-4 text-white/60" />
              </Link>
            </div>

            {/* Telemetry Stats Strip */}
            <div className="pt-4 grid grid-cols-4 gap-2 sm:gap-4 border-t border-white/10 text-center lg:text-left">
              <div className="p-2 sm:p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <p className="text-xl sm:text-2xl font-black text-white font-mono">5</p>
                <p className="text-[10px] font-mono text-white/50 uppercase tracking-wider">
                  Internships
                </p>
              </div>
              <div className="p-2 sm:p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <p className="text-xl sm:text-2xl font-black text-[#c22908] font-mono">1+</p>
                <p className="text-[10px] font-mono text-white/50 uppercase tracking-wider">
                  Years Exp
                </p>
              </div>
              <div className="p-2 sm:p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <p className="text-xl sm:text-2xl font-black text-white font-mono">100+</p>
                <p className="text-[10px] font-mono text-white/50 uppercase tracking-wider">
                  Projects
                </p>
              </div>
              <div className="p-2 sm:p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <p className="text-xl sm:text-2xl font-black text-[#c22908] font-mono">20</p>
                <p className="text-[10px] font-mono text-white/50 uppercase tracking-wider">
                  Claude Certs
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: High-End Circular Profile Frame with Concentric Radar Rings & Glowing Status */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative group">
              
              {/* Outer Orbital Rotating Dashed Rings */}
              <div className="absolute -inset-8 sm:-inset-10 rounded-full border border-dashed border-white/10 animate-spin-slow pointer-events-none" />
              <div className="absolute -inset-14 sm:-inset-16 rounded-full border border-dotted border-[#c22908]/20 animate-spin-reverse-slow pointer-events-none" />

              {/* Intense backdrop halo glow */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#c22908] via-transparent to-[#c22908] opacity-50 blur-2xl group-hover:opacity-80 transition-opacity duration-700 pointer-events-none" />

              {/* Perfectly circular container with premium border */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-92 md:h-92 rounded-full p-2.5 bg-gradient-to-b from-[#1c1c1c] via-[#121212] to-[#0a0a0a] border-2 border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden">
                <div className="w-full h-full rounded-full overflow-hidden border border-[#c22908]/60 shadow-[inset_0_0_20px_rgba(194,41,8,0.3)]">
                  <AssetPlaceholder
                    asset={portfolioAssets.profile.main}
                    className="w-full h-full"
                    imageClassName="w-full h-full object-cover"
                    priority={true}
                  />
                </div>
              </div>

              {/* Available for Opportunities Indicator: Smoothly blinking green status dot */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#0e0e0e]/95 border border-white/20 px-5 py-2 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center gap-3 whitespace-nowrap z-20 backdrop-blur-xl">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_10px_#10b981]" />
                </span>
                <span className="text-xs font-mono font-bold text-white tracking-wider uppercase">
                  Available for Opportunities
                </span>
              </div>
            </div>

            {/* Quick credentials snippet below frame */}
            <div className="mt-10 text-center space-y-1">
              <p className="text-xs font-mono text-[#c22908] tracking-widest uppercase font-bold">
                FOUNDER &amp; CEO · FRONTEND AI ENGINEER
              </p>
              <p className="text-xs text-white/50 font-mono">
                Anthropic Certified · React 19 &amp; Next.js · Core Web Vitals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Technology Logo Marquee */}
      <TechMarquee />

      {/* Engineering Pillars Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#c22908] font-bold">
              // ARCHITECTURAL FOCUS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">
              Engineered for Production Impact
            </h2>
          </div>
          <Link
            href="/services"
            className="text-xs font-mono text-white/70 hover:text-white uppercase tracking-wider inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#c22908] transition-colors"
          >
            <span>Explore All 5 Services</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#c22908]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="glass-card glass-card-hover p-8 rounded-3xl relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-[#c22908]/15 border border-[#c22908]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6 text-[#c22908]" />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block mb-1">
              01 // CAPABILITY
            </span>
            <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Front-End AI Engineering</h3>
            <p className="text-sm text-white/65 leading-relaxed mb-6">
              AI-assisted development workflows, Anthropic Claude API integrations, MCP architectures, and automated verification QA.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/70">Claude API</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/70">MCP Protocol</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/70">AI QA</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-card glass-card-hover p-8 rounded-3xl relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-[#c22908]/15 border border-[#c22908]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Code2 className="w-6 h-6 text-[#c22908]" />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block mb-1">
              02 // CAPABILITY
            </span>
            <h3 className="text-xl font-bold text-white mb-2 tracking-tight">React &amp; Next.js Architecture</h3>
            <p className="text-sm text-white/65 leading-relaxed mb-6">
              Modern App Router patterns, type-safe state orchestrations, and modular component design systems that scale efficiently.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/70">Next.js 16</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/70">TypeScript</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/70">Tailwind</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass-card glass-card-hover p-8 rounded-3xl relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-[#c22908]/15 border border-[#c22908]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 text-[#c22908]" />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block mb-1">
              03 // CAPABILITY
            </span>
            <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Performance &amp; WCAG</h3>
            <p className="text-sm text-white/65 leading-relaxed mb-6">
              Obsessed with Lighthouse metrics, Core Web Vitals, accessible keyboard navigations, and pixel-perfect design token conversions.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/70">Lighthouse 90+</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/70">WCAG 2.1 AA</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/70">Vite 7</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="relative rounded-3xl p-8 sm:p-14 border border-white/15 bg-gradient-to-br from-[#181818] via-[#121212] to-[#090909] overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-[#c22908]/12 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c22908]/20 border border-[#c22908]/40 text-[#c22908] text-xs font-mono font-bold mb-5">
              <Award className="w-3.5 h-3.5" />
              PRODUCTION PORTFOLIO SHOWCASE
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4">
              Explore 6 Deep-Dive Production Web Applications
            </h2>
            <p className="text-base text-white/70 leading-relaxed mb-8">
              From the realistic Virtual University Examination simulation to the Roadster 3D Flight Simulator, ASY Sole E-commerce, atmo. weather app, and Meridian Commerce landing page.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#c22908] hover:bg-[#a52206] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(194,41,8,0.4)]"
              >
                <span>View All 6 Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold tracking-wider transition-all"
              >
                <span>About Abdul Saboor</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
