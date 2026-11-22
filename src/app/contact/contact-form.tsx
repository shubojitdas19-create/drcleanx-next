"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { submitLeadAction } from "@/lib/actions";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const fullMessage = email.trim() ? `Email: ${email.trim()} | Message: ${message.trim()}` : message.trim();
      const res = await submitLeadAction({
        name: name.trim(),
        phone: phone.trim(),
        message: fullMessage,
        address: "Website Contact Form",
      });

      if (res && res.success !== false) {
        setIsSuccess(true);
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
      } else {
        setErrorMsg("Failed to send message. Please reach out to us directly on WhatsApp.");
      }
    } catch {
      setErrorMsg("Network error. Please message us on WhatsApp at +91 7865913249.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSuccess) {
    return (
      <div className="rounded-2xl border border-[#0c8e98]/30 bg-[#f0faf9] p-8 text-center">
        <span className="mx-auto mb-3 grid size-12 place-items-center rounded-full bg-[#0c8e98] text-white">
          <Check size={24} />
        </span>
        <h3 className="text-xl font-bold text-[#102b43]">Message received!</h3>
        <p className="mt-2 text-sm text-[#536d7d]">
          Thank you for contacting Dr Cleanx. Our team in Tarakeswar will get back to you shortly.
        </p>
        <button
          className="mt-6 rounded-xl bg-[#0c8e98] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#097b84]"
          onClick={() => setIsSuccess(false)}
          type="button"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold text-[#102b43]" htmlFor="contact-name">
            Your name <span className="text-red-500">*</span>
          </label>
          <input
            autoComplete="name"
            className="mt-1 w-full rounded-xl border border-[#d6e2ed] bg-white px-3.5 py-2.5 text-sm text-[#102b43] outline-none transition focus:border-[#0c8e98] focus:ring-2 focus:ring-[#0c8e98]/20"
            id="contact-name"
            name="name"
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Arnab"
            required
            type="text"
            value={name}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#102b43]" htmlFor="contact-phone">
            Phone number <span className="text-red-500">*</span>
          </label>
          <input
            autoComplete="tel"
            className="mt-1 w-full rounded-xl border border-[#d6e2ed] bg-white px-3.5 py-2.5 text-sm text-[#102b43] outline-none transition focus:border-[#0c8e98] focus:ring-2 focus:ring-[#0c8e98]/20"
            id="contact-phone"
            name="phone"
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            required
            type="tel"
            value={phone}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-[#102b43]" htmlFor="contact-email">
          Email address <span className="text-xs font-normal text-[#8aa0b0]">(optional)</span>
        </label>
        <input
          autoComplete="email"
          className="mt-1 w-full rounded-xl border border-[#d6e2ed] bg-white px-3.5 py-2.5 text-sm text-[#102b43] outline-none transition focus:border-[#0c8e98] focus:ring-2 focus:ring-[#0c8e98]/20"
          id="contact-email"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          type="email"
          value={email}
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-[#102b43]" htmlFor="contact-message">
          Your message / question <span className="text-red-500">*</span>
        </label>
        <textarea
          className="mt-1 w-full rounded-xl border border-[#d6e2ed] bg-white px-3.5 py-2.5 text-sm text-[#102b43] outline-none transition focus:border-[#0c8e98] focus:ring-2 focus:ring-[#0c8e98]/20"
          id="contact-message"
          name="message"
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help you today?"
          required
          rows={4}
          value={message}
        />
      </div>

      {errorMsg ? <p className="text-xs text-red-600">{errorMsg}</p> : null}

      <button
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0c8e98] py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#097b84] disabled:opacity-60"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" size={17} /> Sending...
          </>
        ) : (
          <>
            <Send size={16} /> Send message
          </>
        )}
      </button>
    </form>
  );
}
