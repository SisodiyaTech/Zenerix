"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import {
  BUDGET_OPTIONS,
  CONTACT_PAGE_COPY,
  MICROCOPY,
  SERVICES,
} from "@/data/zenerixData";

export default function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          company,
          service,
          budget,
          details,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        message?: string;
      } | null;
      if (!res.ok) {
        setErrorMessage(data?.message || MICROCOPY.formError);
        setStatus("error");
        return;
      }
      setStatus("success");
      setFullName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setBudget("");
      setDetails("");
    } catch {
      setErrorMessage(MICROCOPY.formError);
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
            name="fullName"
            type="text"
            autoComplete="name"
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
            name="email"
            type="email"
            autoComplete="email"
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
            htmlFor="z2-phone"
            className="block text-xs uppercase tracking-widest text-[#8AA49E] mb-2"
          >
            Phone Number *
          </label>
          <input
            id="z2-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-lg bg-[#070A09] border border-[#E6FBF6]/10 px-4 py-3 text-sm text-[#E6FBF6] placeholder:text-[#4D645E] focus:outline-none focus:border-[#06D6A0]/60"
          />
        </div>

        <div>
          <label
            htmlFor="z2-company"
            className="block text-xs uppercase tracking-widest text-[#8AA49E] mb-2"
          >
            Company / Brand Name (Optional)
          </label>
          <input
            id="z2-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your brand or company"
            className="w-full rounded-lg bg-[#070A09] border border-[#E6FBF6]/10 px-4 py-3 text-sm text-[#E6FBF6] placeholder:text-[#4D645E] focus:outline-none focus:border-[#06D6A0]/60"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="z2-service"
            className="block text-xs uppercase tracking-widest text-[#8AA49E] mb-2"
          >
            What Service Are You Looking For? *
          </label>
          <select
            id="z2-service"
            name="service"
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

        <div>
          <label
            htmlFor="z2-budget"
            className="block text-xs uppercase tracking-widest text-[#8AA49E] mb-2"
          >
            Estimated Budget *
          </label>
          <select
            id="z2-budget"
            name="budget"
            required
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={`w-full rounded-lg bg-[#070A09] border border-[#E6FBF6]/10 px-4 py-3 text-sm focus:outline-none focus:border-[#06D6A0]/60 ${
              budget ? "text-[#E6FBF6]" : "text-[#4D645E]"
            }`}
          >
            <option value="" disabled className="bg-[#070A09] text-[#4D645E]">
              Select a budget range
            </option>
            {BUDGET_OPTIONS.map((option) => (
              <option
                key={option}
                value={option}
                className="bg-[#070A09] text-[#E6FBF6]"
              >
                {option}
              </option>
            ))}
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
          <span>{errorMessage || MICROCOPY.formError}</span>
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
