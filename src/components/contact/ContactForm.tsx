"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

const SERVICE_OPTIONS = [
  "Front-End AI Engineering",
  "Web Development",
  "Figma to Code",
  "Performance Optimization",
  "Component Systems",
  "Custom Consultation & Mentorship",
];

const BUDGET_OPTIONS = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
  "Flexible / Discussion",
];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    budget: "",
    service: preselectedService || SERVICE_OPTIONS[0],
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [responseMsg, setResponseMsg] = useState("");

 const [prevService, setPrevService] = useState(preselectedService);

if (preselectedService !== prevService) {
  setPrevService(preselectedService);
  if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
    setFormData((prev) => ({ ...prev, service: preselectedService }));
  }
}


  const validate = () => {
    const errs: Record<string, string> = {};

    if (!formData.name.trim()) {
      errs.name = "Full Name is required";
    } else if (formData.name.trim().length < 2) {
      errs.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      errs.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address (e.g., name@domain.com)";
    }

    if (!formData.subject.trim()) {
      errs.subject = "Subject is required";
    }

    if (!formData.service) {
      errs.service = "Please select a service";
    }

    if (!formData.message.trim()) {
      errs.message = "Project details/message is required";
    } else if (formData.message.trim().length < 10) {
      errs.message = "Please provide at least 10 characters describing your inquiry";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setResponseMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setSubmitStatus("success");
        setResponseMsg(data.message || "Thank you! Your message has been sent successfully.");
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#c22908", "#ffffff", "#ff6b4a"],
          });
        } catch {
          // ignore
        }
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          budget: "",
          service: SERVICE_OPTIONS[0],
          message: "",
        });
      } else {
        setSubmitStatus("error");
        setResponseMsg(data.error || "Failed to submit inquiry. Please try again or use the email fallback.");
      }
    } catch {
      setSubmitStatus("error");
      setResponseMsg("Network anomaly. Please try the mailto fallback below.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoUrl = `mailto:abdulsabooryounas@gmail.com?subject=${encodeURIComponent(
    formData.subject || "Project Inquiry for Abdul Saboor Younas"
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || "N/A"}\nService: ${formData.service}\nBudget: ${formData.budget || "N/A"}\n\nProject Details:\n${formData.message}`
  )}`;

  return (
    <div className="glass-card p-6 sm:p-10 lg:p-12 rounded-3xl relative overflow-hidden shadow-2xl">
      {/* Top Accent Gradient Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#c22908] to-transparent" />

      <div className="mb-8">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#c22908] font-bold block mb-1">
          // INQUIRY FORM
        </span>
        <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Send a Project Message
        </h3>
        <p className="text-xs sm:text-sm text-white/60 mt-1">
          Submissions are directly saved into the PostgreSQL database. Expect a response within 24 hours.
        </p>
      </div>

      {submitStatus === "success" && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 text-sm flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-white">Inquiry Received Successfully!</p>
            <p className="text-xs text-emerald-300/90 mt-0.5">{responseMsg}</p>
          </div>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="mb-6 p-4 rounded-2xl bg-red-950/70 border border-red-500/40 text-red-200 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div className="flex-grow">
            <p className="font-bold text-white">Submission Issue</p>
            <p className="text-xs text-red-300/90 mt-0.5">{responseMsg}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Row 1: Full Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className="block text-[11px] font-mono uppercase tracking-widest text-white/70 mb-2">
              Full Name <span className="text-[#c22908]">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Alex Morgan"
              className={`w-full px-4 py-3.5 rounded-2xl bg-[#141414] border text-white text-sm placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-[#c22908] transition-all ${
                errors.name ? "border-red-500" : "border-white/10"
              }`}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="text-xs text-red-400 mt-1">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-[11px] font-mono uppercase tracking-widest text-white/70 mb-2">
              Email Address <span className="text-[#c22908]">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="alex@company.com"
              className={`w-full px-4 py-3.5 rounded-2xl bg-[#141414] border text-white text-sm placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-[#c22908] transition-all ${
                errors.email ? "border-red-500" : "border-white/10"
              }`}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="text-xs text-red-400 mt-1">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Phone & Subject */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="phone" className="block text-[11px] font-mono uppercase tracking-widest text-white/70 mb-2">
              Phone Number <span className="text-white/35 text-[10px] font-normal">(Optional)</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 000-0000"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#141414] border border-white/10 text-white text-sm placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-[#c22908] transition-all"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-[11px] font-mono uppercase tracking-widest text-white/70 mb-2">
              Subject <span className="text-[#c22908]">*</span>
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Frontend AI project / Engineering contract"
              className={`w-full px-4 py-3.5 rounded-2xl bg-[#141414] border text-white text-sm placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-[#c22908] transition-all ${
                errors.subject ? "border-red-500" : "border-white/10"
              }`}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "subject-error" : undefined}
            />
            {errors.subject && (
              <p id="subject-error" className="text-xs text-red-400 mt-1">
                {errors.subject}
              </p>
            )}
          </div>
        </div>

        {/* Row 3: Service Required & Project Budget */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="service" className="block text-[11px] font-mono uppercase tracking-widest text-white/70 mb-2">
              Service Required <span className="text-[#c22908]">*</span>
            </label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-2xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c22908] transition-all"
            >
              {SERVICE_OPTIONS.map((srv) => (
                <option key={srv} value={srv} className="bg-[#181818] text-white">
                  {srv}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="budget" className="block text-[11px] font-mono uppercase tracking-widest text-white/70 mb-2">
              Project Budget <span className="text-white/35 text-[10px] font-normal">(Optional)</span>
            </label>
            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-2xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c22908] transition-all"
            >
              <option value="" className="bg-[#181818] text-white/60">
                Select an estimated budget range
              </option>
              {BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b} className="bg-[#181818] text-white">
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Project Details / Message */}
        <div>
          <label htmlFor="message" className="block text-[11px] font-mono uppercase tracking-widest text-white/70 mb-2">
            Project Details / Message <span className="text-[#c22908]">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me about your project, timeline, technical objectives, or role..."
            className={`w-full px-4 py-3.5 rounded-2xl bg-[#141414] border text-white text-sm placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-[#c22908] transition-all resize-y ${
              errors.message ? "border-red-500" : "border-white/10"
            }`}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p id="message-error" className="text-xs text-red-400 mt-1">
              {errors.message}
            </p>
          )}
        </div>

        {/* Submit & Mailto Fallback */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#c22908] hover:bg-[#a52206] text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-[0_0_25px_rgba(194,41,8,0.35)] hover:shadow-[0_0_40px_rgba(194,41,8,0.6)] disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <span>Submit Inquiry</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>

          <a
            href={mailtoUrl}
            className="text-xs font-mono text-white/60 hover:text-white underline inline-flex items-center gap-1.5 transition-colors"
            title="Open native email client with pre-filled message"
          >
            <Mail className="w-3.5 h-3.5 text-[#c22908]" />
            <span>Or send via email client (Direct Mailto)</span>
          </a>
        </div>
      </form>
    </div>
  );
}
