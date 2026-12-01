import React from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Sparkles, 
  Users, 
  CheckCircle2, 
  HeartHandshake,
  Compass,
  Code
} from "lucide-react";
import { portfolioAssets } from "@/data/portfolioAssets";
import AssetPlaceholder from "@/components/media/AssetPlaceholder";
import CounterItem from "@/components/about/CounterItem";

export const metadata = {
  title: "About Me | Abdul Saboor Younas",
  description:
    "Learn about Abdul Saboor Younas — Frontend AI Engineer, Frontend Developer, and Founder & CEO of SKA Community.",
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Top Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#c22908] font-bold px-3.5 py-1.5 rounded-full bg-[#c22908]/15 border border-[#c22908]/30 inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#c22908]" />
          BIOGRAPHY &amp; LEADERSHIP
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mt-4">
          About Me
        </h1>
        <p className="text-white/60 text-base sm:text-lg mt-3 leading-relaxed">
          Bridging modern frontend engineering with production AI-powered development workflows.
        </p>
      </div>

      {/* Main Bio Showcase Card */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 mb-20 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Concentric Frame Profile */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative group">
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#c22908] via-transparent to-[#c22908] opacity-50 blur-2xl group-hover:opacity-75 transition-opacity duration-700 pointer-events-none" />

              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-2.5 bg-gradient-to-b from-[#222222] via-[#141414] to-[#0a0a0a] border-2 border-white/20 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden border border-[#c22908]/60 shadow-[inset_0_0_20px_rgba(194,41,8,0.3)]">
                  <AssetPlaceholder
                    asset={portfolioAssets.profile.main}
                    className="w-full h-full"
                    imageClassName="w-full h-full object-cover"
                    priority={true}
                  />
                </div>
              </div>

              {/* Credential pill */}
              <div className="mt-6 text-center">
                <p className="text-base font-bold text-white">Abdul Saboor Younas</p>
                <p className="text-xs font-mono text-[#c22908] uppercase tracking-widest font-semibold mt-0.5">
                  Frontend AI Engineer · Founder &amp; CEO
                </p>
              </div>
            </div>
          </div>

          {/* Right: The Exact Content from Prompt */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-5 text-base sm:text-lg text-white/80 leading-relaxed font-normal">
              <p className="text-xl sm:text-2xl font-bold text-white leading-snug">
                I&apos;m Abdul Saboor Younas, a Frontend Developer and Frontend AI Engineer focused on creating modern, responsive, and user-friendly web applications.
              </p>
              <p>
                I&apos;ve completed 5 real-world internships where I worked on practical development tasks and real-world projects. These experiences helped me strengthen my technical skills, understand professional development workflows, and improve my problem-solving abilities.
              </p>
              <p>
                With 1+ year of practical development experience and 100+ projects completed, I continuously work towards delivering high-quality digital experiences.
              </p>
              <p>
                I&apos;m also the Founder &amp; CEO of SKA Community, an initiative focused on helping freshers, university students, and young graduates solve real-world career challenges through learning, sharing, and growth opportunities.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/experience"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#c22908] hover:bg-[#a52206] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(194,41,8,0.35)]"
              >
                <span>View Internship Track</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs font-semibold tracking-wider transition-all"
              >
                <span>Get In Touch</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Counters Section */}
      <div className="mb-20">
        <div className="text-center mb-10">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#c22908] font-bold">
            // MEASURABLE MILESTONES
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">
            Verified Practical Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <CounterItem
            value={5}
            highlightIndex="01 // INTERNSHIPS"
            label="Real Internships Completed"
            description="Corelyn, Progree, Aptura, FlyRank AI, CodeAlpha, Elevvo"
          />
          <CounterItem
            value={1}
            suffix="+"
            highlightIndex="02 // TIME"
            label="Year of Experience"
            description="Hands-on frontend engineering, production releases, AI integration"
          />
          <CounterItem
            value={100}
            suffix="+"
            highlightIndex="03 // DELIVERY"
            label="Projects Completed"
            description="Production applications, simulations, full-funnel e-commerce &amp; dashboards"
          />
          <CounterItem
            value={100}
            suffix="%"
            highlightIndex="04 // FIDELITY"
            label="Client Satisfaction"
            description="Committed to delivery quality, WCAG accessibility, and technical precision"
          />
        </div>
      </div>

      {/* SKA Community Founder Spotlight */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/70">
              <Users className="w-3.5 h-3.5 text-[#c22908]" />
              COMMUNITY LEADERSHIP
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Founder &amp; CEO @SKA Community
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              SKA Community was founded to bridge the critical gap between academic curriculum and high-velocity industry engineering expectations. Through hands-on mentorship, code reviews, and project collaboration, we empower aspiring developers to build production-grade web applications.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
              <div className="flex items-center gap-2.5 text-xs text-white/80">
                <CheckCircle2 className="w-4 h-4 text-[#c22908] shrink-0" />
                <span>Mentorship for freshers &amp; undergrads</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-white/80">
                <CheckCircle2 className="w-4 h-4 text-[#c22908] shrink-0" />
                <span>Real-world career guidance &amp; internships</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-white/80">
                <CheckCircle2 className="w-4 h-4 text-[#c22908] shrink-0" />
                <span>Practical project-based roadmaps</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-white/80">
                <CheckCircle2 className="w-4 h-4 text-[#c22908] shrink-0" />
                <span>Community collaboration &amp; code reviews</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center p-8 rounded-3xl bg-[#0f0f0f]/90 border border-white/10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#c22908]/30 to-[#c22908]/10 border border-[#c22908]/50 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(194,41,8,0.3)]">
              <HeartHandshake className="w-8 h-8 text-[#c22908]" />
            </div>
            <p className="text-lg font-bold text-white">Community First</p>
            <p className="text-xs text-white/50 mt-1 max-w-[220px]">
              Empowering developers to build real-world careers through collaboration and shared growth.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
