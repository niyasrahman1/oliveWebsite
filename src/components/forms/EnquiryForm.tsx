"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";

interface EnquiryFormProps {
  type?: "general" | "careers" | "franchise";
  defaultSubject?: string;
}

export function EnquiryForm({
  type = "general",
  defaultSubject = "",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject: subject || `${type} enquiry`,
          message,
          type,
          consent,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your details and try again.");
        return;
      }

      setStatus("success");
      setFeedback("Thank you! Your enquiry has been received.");
      setName("");
      setEmail("");
      setPhone("");
      setSubject(defaultSubject);
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Something went wrong. Please try again later.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 border border-[#DDD7CB] bg-white p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F5C54]"
          >
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 w-full border-b border-[#DDD7CB] bg-transparent py-2.5 text-sm text-[#1F1F1D] placeholder:text-[#A6A095] focus:border-[#1E3A2F] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F5C54]"
          >
            Phone Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="mt-2 w-full border-b border-[#DDD7CB] bg-transparent py-2.5 text-sm text-[#1F1F1D] placeholder:text-[#A6A095] focus:border-[#1E3A2F] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F5C54]"
          >
            Email (Optional)
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full border-b border-[#DDD7CB] bg-transparent py-2.5 text-sm text-[#1F1F1D] placeholder:text-[#A6A095] focus:border-[#1E3A2F] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="enquiry-subject"
            className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F5C54]"
          >
            Subject *
          </label>
          <input
            id="enquiry-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="How can we help?"
            className="mt-2 w-full border-b border-[#DDD7CB] bg-transparent py-2.5 text-sm text-[#1F1F1D] placeholder:text-[#A6A095] focus:border-[#1E3A2F] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F5C54]"
        >
          Message *
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message here..."
          className="mt-2 w-full border-b border-[#DDD7CB] bg-transparent py-2.5 text-sm text-[#1F1F1D] placeholder:text-[#A6A095] focus:border-[#1E3A2F] focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#5F5C54]">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 border-[#DDD7CB] accent-[#1E3A2F]"
        />
        <span>
          I agree to Olive Bakes &amp; Restaurant using these details to respond
          to my enquiry in accordance with the Privacy Policy.
        </span>
      </label>

      {status === "success" && (
        <div className="flex items-center gap-2 border border-[#1E3A2F]/30 bg-[#1E3A2F]/5 p-3 text-sm text-[#1E3A2F]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-center gap-2 border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full border border-[#1E3A2F] bg-[#1E3A2F] px-10 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white transition hover:bg-transparent hover:text-[#1E3A2F] disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
