import React, { Suspense } from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  Sparkles, 
  ArrowUpRight,
  Clock,
  ShieldCheck
} from "lucide-react";
import { LinkedInIcon, GitHubIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import ContactForm from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact & Collaboration | Abdul Saboor Younas",
  description:
    "Get in touch with Abdul Saboor Younas — Frontend AI Engineer and Founder & CEO of SKA Community. Open for client projects, full-time engineering roles, and advisory consultations.",
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#c22908] font-bold px-3.5 py-1.5 rounded-full bg-[#c22908]/15 border border-[#c22908]/30 inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#c22908]" />
          CONNECT &amp; INITIATE
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mt-4">
          Let&apos;s Connect &amp; Collaborate
        </h1>
        <p className="text-white/60 text-base sm:text-lg mt-3 leading-relaxed">
          Available for innovative frontend AI engineering roles, technical contracts, and developer leadership initiatives.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Direct Contact Details & Social Channels */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick Info Cards */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#c22908] shadow-[0_0_8px_#c22908]" />
                Direct Communication Coordinates
              </h3>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                ACTIVE
              </span>
            </div>

            <div className="space-y-4">
              {/* Location */}
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-[#181818] border border-white/10 flex items-center justify-center text-[#c22908] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">
                    LOCATION
                  </span>
                  <p className="text-sm font-bold text-white mt-0.5">
                    Gujranwala, Punjab, Pakistan
                  </p>
                </div>
              </div>

              {/* Email with mailto: link */}
              <a
                href="mailto:abdulsabooryounas@gmail.com"
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-[#c22908]/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#181818] border border-white/10 flex items-center justify-center text-[#c22908] shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-grow">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">
                    DIRECT EMAIL
                  </span>
                  <p className="text-sm font-bold text-white mt-0.5 truncate group-hover:text-[#c22908] transition-colors">
                    abdulsabooryounas@gmail.com
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white shrink-0 mt-2" />
              </a>

              {/* Phone with tel: link */}
              <a
                href="tel:+923378627966"
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-[#c22908]/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#181818] border border-white/10 flex items-center justify-center text-[#c22908] shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-grow">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">
                    DIRECT PHONE / CALL
                  </span>
                  <p className="text-sm font-bold text-white mt-0.5 group-hover:text-[#c22908] transition-colors font-mono">
                    +92 337 8627966
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white shrink-0 mt-2" />
              </a>

              {/* WhatsApp direct chat */}
              <a
                href="https://wa.me/923378627966"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-[#c22908]/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#181818] border border-white/10 flex items-center justify-center text-[#c22908] shrink-0 group-hover:scale-105 transition-transform">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-grow">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">
                    WHATSAPP DIRECT
                  </span>
                  <p className="text-sm font-bold text-white mt-0.5 group-hover:text-[#c22908] transition-colors">
                    Start Chat (+92 337 8627966)
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white shrink-0 mt-2" />
              </a>
            </div>

            {/* Timezone and SLA */}
            <div className="pt-2 border-t border-white/10 flex items-center gap-3 text-xs text-white/60 font-mono">
              <Clock className="w-4 h-4 text-[#c22908]" />
              <span>PKT Timezone (UTC+5) · Response SLA: &lt; 24h</span>
            </div>
          </div>

          {/* Social Profiles Grid */}
          <div className="glass-card p-6 rounded-3xl">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-3">
              // VERIFIED PROFILES
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://www.linkedin.com/in/abdulsabooryounas"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] hover:bg-[#c22908]/20 border border-white/10 hover:border-[#c22908]/50 text-white text-xs font-mono font-bold transition-all group"
              >
                <span className="flex items-center gap-2">
                  <LinkedInIcon className="w-4 h-4 text-[#c22908]" />
                  LinkedIn
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>

              <a
                href="https://www.github.com/saboor-marketer"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] hover:bg-[#c22908]/20 border border-white/10 hover:border-[#c22908]/50 text-white text-xs font-mono font-bold transition-all group"
              >
                <span className="flex items-center gap-2">
                  <GitHubIcon className="w-4 h-4 text-[#c22908]" />
                  GitHub
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <div className="lg:col-span-7">
          <Suspense fallback={<div className="p-12 text-center text-white/50 font-mono">Loading form...</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
