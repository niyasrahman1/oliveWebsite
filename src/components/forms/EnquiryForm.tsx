"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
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
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const website = new FormData(e.currentTarget).get("website");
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
          website,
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
      setConsent(false);
    } catch {
      setStatus("error");
      setFeedback("Something went wrong. Please try again later.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card space-y-6 p-6 sm:p-8"
    >
      {/* Honeypot for bots; hidden from people and assistive tech */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-sm font-medium text-stone-200"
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
            className="field"
          />
        </div>
        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-sm font-medium text-stone-200"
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
            className="field"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-sm font-medium text-stone-200"
          >
            Email (Optional)
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="field"
          />
        </div>
        <div>
          <label
            htmlFor="enquiry-subject"
            className="block text-sm font-medium text-stone-200"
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
            className="field"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-sm font-medium text-stone-200"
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
          className="field"
        />
      </div>

      <label className="flex items-start gap-3 text-sm leading-relaxed text-stone-300">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-[#F0D998]"
        />
        <span>
          I agree to Olive Restaurant using these details to respond
          to my enquiry in accordance with the{" "}
          <Link
            href="/privacy-policy"
            className="text-[#F0D998] underline underline-offset-4"
          >
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {status === "success" && (
        <div role="status" className="flex items-center gap-2 rounded-xl border border-[#8DA352]/60 bg-[#5D6E33]/25 p-4 text-sm text-[#FAF8F2]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="flex items-center gap-2 rounded-xl border border-[#FFB4A2]/50 bg-[#FFB4A2]/10 p-4 text-sm text-[#FFB4A2]">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary w-full sm:w-auto"
      >
        {status === "submitting" ? "Sending..." : "Send enquiry"}
      </button>
    </form>
  );
}
