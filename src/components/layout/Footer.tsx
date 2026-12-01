import React from "react";
import Link from "next/link";
import { Mail, MessageSquare, ArrowUpRight } from "lucide-react";
import { LinkedInIcon, GitHubIcon } from "@/components/icons/BrandIcons";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#090909] border-t border-white/10 text-white/70 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-[#c22908]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-14">
          
          {/* Column 1: Bio / Brand */}
          <div className="md:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#c22908] via-[#a32206] to-[#691403] flex items-center justify-center font-black text-white text-base shadow-[0_0_20px_rgba(194,41,8,0.4)]">
                  AS
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">Abdul Saboor Younas</h3>
                  <p className="text-xs font-mono text-[#c22908] font-bold tracking-wider uppercase">
                    Frontend AI-Engineer &amp; Founder @SKA Community
                  </p>
                </div>
              </div>
              <p className="text-sm text-white/65 leading-relaxed max-w-md">
                Building web experiences that drive real impact with REACT &amp; AI. 
                Combining modern frontend engineering, Anthropic-certified AI workflows, 
                and accessible interfaces that convert.
              </p>
            </div>

            <div className="pt-2">
              <a
                href="mailto:abdulsabooryounas@gmail.com"
                className="inline-flex items-center gap-2 text-xs font-mono text-white/80 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 rounded-xl px-4 py-2.5 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#c22908]" />
                <span>abdulsabooryounas@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-4">
            <h4 className="text-[10px] font-mono tracking-[0.25em] uppercase text-white font-bold mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#c22908] shadow-[0_0_6px_#c22908]" />
              QUICK NAVIGATION
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/60 hover:text-white hover:translate-x-1 transition-all duration-200 py-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Connect & Socials */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-mono tracking-[0.25em] uppercase text-white font-bold mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#c22908] shadow-[0_0_6px_#c22908]" />
              CONNECT
            </h4>
            <div className="flex flex-col space-y-2.5">
              <a
                href="https://www.linkedin.com/in/abdulsabooryounas"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-sm text-white/70 hover:text-white group px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 transition-all"
              >
                <span className="flex items-center gap-2.5">
                  <LinkedInIcon className="w-4 h-4 text-[#c22908]" />
                  LinkedIn
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://www.github.com/saboor-marketer"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-sm text-white/70 hover:text-white group px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 transition-all"
              >
                <span className="flex items-center gap-2.5">
                  <GitHubIcon className="w-4 h-4 text-[#c22908]" />
                  GitHub
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://wa.me/923378627966"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-sm text-white/70 hover:text-white group px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 transition-all"
              >
                <span className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#c22908]" />
                  WhatsApp
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 mt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50 text-center sm:text-left font-mono">
            &copy; 2026 Abdul Saboor Younas. All Rights Reserved. Engineered with React &amp; AI.
          </p>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-white/40 hidden sm:inline">Follow on</span>
            <a
              href="https://www.linkedin.com/in/abdulsabooryounas"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abdul Saboor Younas on LinkedIn"
              className="w-8 h-8 rounded-xl bg-white/5 hover:bg-[#c22908] border border-white/10 hover:border-[#c22908] flex items-center justify-center text-white/70 hover:text-white transition-all shadow-sm"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href="https://www.github.com/saboor-marketer"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abdul Saboor Younas on GitHub"
              className="w-8 h-8 rounded-xl bg-white/5 hover:bg-[#c22908] border border-white/10 hover:border-[#c22908] flex items-center justify-center text-white/70 hover:text-white transition-all shadow-sm"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
