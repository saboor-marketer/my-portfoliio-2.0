"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

const [prevPathname, setPrevPathname] = useState(pathname);

if (pathname !== prevPathname) {
  setPrevPathname(pathname);
  setMobileMenuOpen(false);
}


  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2.5 sm:py-3" : "py-3.5 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-2xl transition-all duration-300 ${
            scrolled
              ? "bg-[#111111]/85 backdrop-blur-xl border border-white/10 shadow-[0_15px_35px_-10px_rgba(0,0,0,0.8)]"
              : "bg-[#111111]/60 backdrop-blur-md border border-white/5"
          }`}
        >
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none rounded-xl"
          >
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#c22908] via-[#a32206] to-[#691403] flex items-center justify-center font-black text-white text-sm shadow-[0_0_20px_rgba(194,41,8,0.4)] group-hover:scale-105 transition-transform duration-300">
                AS
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#111111]" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-white tracking-tight text-sm sm:text-base group-hover:text-white/90 transition-colors">
                Abdul Saboor Younas
              </span>
              <span className="text-[10px] text-white/50 tracking-wider font-mono flex items-center gap-1.5">
                <span className="text-[#c22908] font-bold">●</span>
                FRONTEND AI-ENGINEER
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                    isActive
                      ? "text-white bg-white/10 shadow-inner"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-3 right-3 h-[2px] bg-[#c22908] rounded-full shadow-[0_0_10px_#c22908]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#c22908] via-[#e0340d] to-[#c22908] hover:from-[#a52206] hover:to-[#881c05] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(194,41,8,0.35)] hover:shadow-[0_0_35px_rgba(194,41,8,0.55)] hover:-translate-y-0.5"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 focus:outline-none"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-4 top-[74px] bg-[#111111]/95 border border-white/15 backdrop-blur-2xl px-5 py-6 rounded-3xl shadow-2xl transition-all animate-in fade-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                    isActive
                      ? "text-white bg-[#c22908]/15 border border-[#c22908]/30 shadow-sm"
                      : "text-white/75 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <Sparkles className="w-4 h-4 text-[#c22908]" />}
                </Link>
              );
            })}

            <div className="pt-4 border-t border-white/10 mt-2">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#c22908] hover:bg-[#a52206] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#c22908]/30"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
