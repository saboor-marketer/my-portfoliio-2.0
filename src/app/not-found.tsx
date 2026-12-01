import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[#c22908]/15 border border-[#c22908]/30 shadow-xl shadow-[#c22908]/20">
          <Compass className="w-10 h-10 text-[#c22908]" />
        </div>

        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#c22908] font-bold">
            404 Error
          </span>
          <h1 className="text-4xl font-extrabold text-white tracking-tight mt-2 sm:text-5xl">
            Page Not Found
          </h1>
          <p className="text-white/60 text-sm mt-3 leading-relaxed">
            The page you are looking for does not exist or has been relocated within the portfolio navigation.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#c22908] hover:bg-[#a52206] text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-md shadow-[#c22908]/25"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold uppercase tracking-wider transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
