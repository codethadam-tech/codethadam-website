"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const projectTypes = [
  "Web Application Development",
  "Mobile App Development",
  "Custom Software Development",
  "SaaS Product Development",
  "API & Backend Development",
  "UI/UX Design",
  "Other / Technical Consultation",
];

const budgetRanges = [
  "Prefer not to specify",
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $35,000",
  "$35,000+",
];

export default function ContactForm({ contactEmail }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    description: "",
    budget: "",
    website: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "", unconfigured: false });

  function validate() {
    const nextErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.projectType) {
      nextErrors.projectType = "Please select a project type.";
    }
    if (form.description.trim().length < 20) {
      nextErrors.description = "Please share at least 20 characters about your project.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ state: "submitting", message: "", unconfigured: false });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        trackEvent("generate_lead", {
          project_type: form.projectType,
        });
        setStatus({ state: "success", message: data.message, unconfigured: false });
        setForm({
          name: "",
          email: "",
          company: "",
          projectType: "",
          description: "",
          budget: "",
          website: "",
        });
        return;
      }

      if (data.errors) {
        setErrors(data.errors);
        setStatus({ state: "idle", message: "", unconfigured: false });
        return;
      }

      setStatus({
        state: "error",
        message: data.message || "Could not submit your enquiry.",
        unconfigured: data.configured === false,
      });
    } catch {
      setStatus({
        state: "error",
        message: "Network error while submitting. Please email us directly.",
        unconfigured: false,
      });
    }
  }

  const mailtoSubject = encodeURIComponent(
    `Project Enquiry: ${form.projectType || "General"} — ${form.name || "New Inquiry"}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "N/A"}\nProject Type: ${form.projectType}\nBudget: ${form.budget || "Not specified"}\n\nProject Description:\n${form.description}`
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#E4E2DC] bg-white p-6 shadow-xs sm:p-8"
    >
      <h2 className="text-2xl font-bold text-[#1E2128]">Project Enquiry Form</h2>
      <p className="mt-2 text-sm text-[#525866]">
        Fields marked with <span className="text-[#B91C1C]">*</span> are required.
      </p>

      {/* Honeypot field for basic spam prevention */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[#1E2128]">
            Name <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-[#CCC9C0] bg-white px-3.5 py-2.5 text-sm text-[#1E2128] focus:border-[#C1592E]"
            placeholder="Your full name"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-[#B91C1C]">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#1E2128]">
            Email <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-[#CCC9C0] bg-white px-3.5 py-2.5 text-sm text-[#1E2128] focus:border-[#C1592E]"
            placeholder="you@company.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-medium text-[#1E2128]">
            Company Name <span className="text-xs font-normal text-[#717784]">(Optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-[#CCC9C0] bg-white px-3.5 py-2.5 text-sm text-[#1E2128] focus:border-[#C1592E]"
            placeholder="Your company or organization"
          />
        </div>

        <div>
          <label htmlFor="projectType" className="block text-sm font-medium text-[#1E2128]">
            Project Type <span className="text-[#B91C1C]">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            required
            value={form.projectType}
            onChange={(e) => setForm({ ...form, projectType: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-[#CCC9C0] bg-white px-3.5 py-2.5 text-sm text-[#1E2128] focus:border-[#C1592E]"
          >
            <option value="">Select a service...</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="mt-1 text-xs text-[#B91C1C]">{errors.projectType}</p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="budget" className="block text-sm font-medium text-[#1E2128]">
          Estimated Budget <span className="text-xs font-normal text-[#717784]">(Optional)</span>
        </label>
        <select
          id="budget"
          name="budget"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          className="mt-1.5 w-full rounded-lg border border-[#CCC9C0] bg-white px-3.5 py-2.5 text-sm text-[#1E2128] focus:border-[#C1592E]"
        >
          {budgetRanges.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="description" className="block text-sm font-medium text-[#1E2128]">
          Project Description <span className="text-[#B91C1C]">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="mt-1.5 w-full rounded-lg border border-[#CCC9C0] bg-white px-3.5 py-2.5 text-sm text-[#1E2128] focus:border-[#C1592E]"
          placeholder="Describe what you are building, key goals, and any target timeline..."
        />
        {errors.description && (
          <p className="mt-1 text-xs text-[#B91C1C]">{errors.description}</p>
        )}
      </div>

      {status.state === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] p-4 text-sm text-[#15803D]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{status.message}</p>
        </div>
      )}

      {status.state === "error" && (
        <div
          role="alert"
          className="mt-5 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] p-4 text-sm text-[#B45309]"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-medium">{status.message}</p>
              <a
                href={`mailto:${contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`}
                className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#A64821] underline underline-offset-4"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send via your email client ({contactEmail})
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6">
        <button
          type="submit"
          disabled={status.state === "submitting"}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#C1592E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A64821] disabled:opacity-60"
        >
          {status.state === "submitting" ? "Sending..." : "Submit Enquiry"}
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
