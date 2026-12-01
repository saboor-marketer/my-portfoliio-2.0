import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { portfolioAssets } from "@/data/portfolioAssets";
import ExperienceTimeline, { ExperienceItem } from "@/components/experience/ExperienceTimeline";

export const metadata = {
  title: "Experience & Internships | Abdul Saboor Younas",
  description:
    "Explore the professional development journey of Abdul Saboor Younas: Founder & CEO at SKA Community and 5 real-world engineering internships with verified certificates and recommendations.",
};

const EXPERIENCES: ExperienceItem[] = [
  {
    id: "ska-community",
    position: "Founder & CEO",
    company: "SKA Community",
    employmentType: "Self-employed",
    duration: "September 2026 – Present",
    isCurrent: true,
    logoAsset: portfolioAssets.experience.skaCommunity.logo,
    description:
      "Founded and lead SKA Community, an initiative focused on helping freshers, university students, and young graduates solve real-world career challenges through practical learning, internship opportunities, and professional development.",
    highlights: [
      "Mentoring freshers and undergraduates on production frontend best practices",
      "Organizing hands-on collaborative project cycles and code reviews",
      "Guiding students through real-world career challenges and portfolio design",
    ],
  },
  {
    id: "corelyn",
    position: "Front-End Development Intern",
    company: "Corelyn",
    employmentType: "Internship",
    duration: "November 2026 – Present",
    isCurrent: true,
    logoAsset: portfolioAssets.experience.corelyn.logo,
    description:
      "Engaged in frontend architecture implementation, component library enhancement, cross-browser compatibility testing, and responsive styling for web platforms.",
    highlights: [
      "Developing scalable user interface components in modern React",
      "Collaborating on sprint goals and peer code reviews",
    ],
  },
  {
    id: "progree",
    position: "Frontend Development",
    company: "Progree",
    employmentType: "Internship",
    duration: "October 2026 – November 2026",
    logoAsset: portfolioAssets.experience.progree.logo,
    certificateAsset: portfolioAssets.experience.progree.certificate,
    recommendationAsset: portfolioAssets.experience.progree.recommendation,
    description:
      "Worked on core web development initiatives, implementing interactive frontend features, resolving rendering bottlenecks, and ensuring clean layout behavior across device breakpoints.",
    highlights: [
      "Completed real-world frontend assignments and feature tickets",
      "Awarded official internship completion certificate & letter of recommendation",
    ],
  },
  {
    id: "aptura",
    position: "Frontend Developer",
    company: "Aptura Tech Solutions",
    employmentType: "Internship",
    duration: "August 2026 – September 2026",
    logoAsset: portfolioAssets.experience.aptura.logo,
    certificateAsset: portfolioAssets.experience.aptura.certificate,
    recommendationAsset: portfolioAssets.experience.aptura.recommendation,
    description:
      "Developed modular interface modules, integrated RESTful APIs with state management pipelines, and translated complex design specifications into high-performance web pages.",
    highlights: [
      "Strengthened professional engineering workflows and state isolation",
      "Received letter of recommendation and certificate of completion",
    ],
  },
  {
    id: "flyrank",
    position: "Front-end AI Engineering Intern",
    company: "FlyRank AI",
    employmentType: "Internship",
    duration: "July 2026 – August 2026",
    logoAsset: portfolioAssets.experience.flyrank.logo,
    certificateAsset: portfolioAssets.experience.flyrank.certificate,
    recommendationAsset: portfolioAssets.experience.flyrank.recommendation,
    description:
      "Focused on front-end AI workflows, prompt-driven UI generation, AI validation routines, and integrating intelligent features into web products.",
    highlights: [
      "Explored prompt-engineered UI generation and AI output QA",
      "Verified AI-assisted code pipelines against production criteria",
    ],
  },
  {
    id: "codealpha",
    position: "Frontend Developer",
    company: "CodeAlpha",
    employmentType: "Internship",
    duration: "October 2025 – November 2025",
    logoAsset: portfolioAssets.experience.codealpha.logo,
    certificateAsset: portfolioAssets.experience.codealpha.certificate,
    recommendationAsset: portfolioAssets.experience.codealpha.recommendation,
    description:
      "Delivered production frontend tasks, created responsive templates, refined cross-platform layouts, and demonstrated disciplined Git version control workflows.",
    highlights: [
      "Completed multiple sprint milestones and client prototypes",
      "Awarded internship completion certificate & letter of recommendation",
    ],
  },
  {
    id: "elevvo",
    position: "Frontend Web Developer",
    company: "Elevvo Pathways",
    employmentType: "Internship",
    duration: "September 2025 – October 2025",
    logoAsset: portfolioAssets.experience.elevvo.logo,
    certificateAsset: portfolioAssets.experience.elevvo.certificate,
    description:
      "Built semantic HTML5, modern CSS, and JavaScript interfaces. Gained deep foundation in practical web workflows, DOM optimization, and accessible markup.",
    highlights: [
      "Completed foundational real-world development tasks",
      "Verified certificate of completion",
    ],
  },
];

export default function ExperiencePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#c22908] font-bold px-3.5 py-1.5 rounded-full bg-[#c22908]/15 border border-[#c22908]/30 inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#c22908]" />
          CAREER TRACK &amp; INTERNSHIPS
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mt-4">
          Experience &amp; Internships
        </h1>
        <p className="text-white/60 text-base sm:text-lg mt-3 leading-relaxed">
          Five real-world engineering internships, verified recommendations, and entrepreneurial leadership as Founder &amp; CEO of SKA Community.
        </p>
      </div>

      {/* Timeline Component */}
      <ExperienceTimeline experiences={EXPERIENCES} />

      {/* Bottom Certifications Bridge */}
      <div className="mt-20 text-center p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-[#171717] via-[#121212] to-[#171717] border border-white/10 shadow-2xl">
        <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">Want to explore verified Anthropic Certifications?</h3>
        <p className="text-sm text-white/60 max-w-xl mx-auto mb-6">
          Abdul Saboor Younas has completed 20 specialized Anthropic certifications covering Claude Code, Model Context Protocol, and agent skills.
        </p>
        <Link
          href="/education"
          className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#c22908] hover:bg-[#a52206] text-white text-xs font-bold uppercase tracking-widest transition-all shadow-[0_0_25px_rgba(194,41,8,0.4)]"
        >
          <span>View 20 Anthropic Certifications</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
