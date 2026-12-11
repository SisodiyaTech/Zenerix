"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import {
  CONTACT_PAGE_COPY,
  MICROCOPY,
  SERVICES,
} from "@/data/zenerixData";

export default function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, company, service, details }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setFullName("");
      setEmail("");
      setCompany("");
      setDetails("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#0E1513] border border-[#E6FBF6]/10 rounded-xl p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="z2-fullname"
            className="block text-xs uppercase tracking-widest text-[#8AA49E] mb-2"
          >
            Full Name *
          </label>
          <input
            id="z2-fullname"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-lg bg-[#070A09] border border-[#E6FBF6]/10 px-4 py-3 text-sm text-[#E6FBF6] placeholder:text-[#4D645E] focus:outline-none focus:border-[#06D6A0]/60"
          />
        </div>

        <div>
          <label
            htmlFor="z2-email"
            className="block text-xs uppercase tracking-widest text-[#8AA49E] mb-2"
          >
            Email Address *
          </label>
          <input
            id="z2-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-lg bg-[#070A09] border border-[#E6FBF6]/10 px-4 py-3 text-sm text-[#E6FBF6] placeholder:text-[#4D645E] focus:outline-none focus:border-[#06D6A0]/60"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="z2-company"
            className="block text-xs uppercase tracking-widest text-[#8AA49E] mb-2"
          >
            Company / Brand Name (Optional)
          </label>
          <input
            id="z2-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your brand or company"
            className="w-full rounded-lg bg-[#070A09] border border-[#E6FBF6]/10 px-4 py-3 text-sm text-[#E6FBF6] placeholder:text-[#4D645E] focus:outline-none focus:border-[#06D6A0]/60"
          />
        </div>

        <div>
          <label
            htmlFor="z2-service"
            className="block text-xs uppercase tracking-widest text-[#8AA49E] mb-2"
          >
            What Service Are You Looking For? *
          </label>
          <select
            id="z2-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-lg bg-[#070A09] border border-[#E6FBF6]/10 px-4 py-3 text-sm text-[#E6FBF6] focus:outline-none focus:border-[#06D6A0]/60"
          >
            {SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="Multiple Services">Multiple Services</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="z2-details"
          className="block text-xs uppercase tracking-widest text-[#8AA49E] mb-2"
        >
          Tell Us About Your Project *
        </label>
        <textarea
          id="z2-details"
          rows={5}
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tell us about your idea, your goals, and what you're looking for..."
          className="w-full rounded-lg bg-[#070A09] border border-[#E6FBF6]/10 px-4 py-3 text-sm text-[#E6FBF6] placeholder:text-[#4D645E] focus:outline-none focus:border-[#06D6A0]/60 resize-y"
        />
      </div>

      {status === "success" && (
        <div className="rounded-lg border border-[#06D6A0]/40 bg-[#06D6A0]/10 px-4 py-3 text-sm text-[#E6FBF6] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#06D6A0] shrink-0" />
          <span>{MICROCOPY.formSuccess}</span>
        </div>
      )}

      {status === "error" && (
        <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{MICROCOPY.formError}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-[#070A09] bg-[#06D6A0] hover:bg-[#09D5A0] px-7 py-3.5 rounded transition-all shadow-[0_0_20px_rgba(6,214,160,0.25)] disabled:opacity-50"
      >
        <Send className="w-3.5 h-3.5" />
        <span>
          {status === "submitting" ? "Sending..." : CONTACT_PAGE_COPY.button}
        </span>
      </button>
    </form>
  );
}
