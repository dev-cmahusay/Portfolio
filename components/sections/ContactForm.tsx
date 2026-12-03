"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PressButton } from "@/components/motion/PressButton";
import type {
  ContactApiResponse,
  ContactFieldErrors,
} from "@/lib/contact/schema";

interface ContactFormProps {
  formToken: string;
  fallbackEmail: string;
}

type FormStatus = "idle" | "sending" | "success" | "error";

export function ContactForm({ formToken, fallbackEmail }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setStatusMessage("Sending your message...");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          website,
          formToken,
        }),
      });

      const data = (await response.json()) as ContactApiResponse;

      if (!response.ok || !data.ok) {
        setStatus("error");
        setStatusMessage(
          data.message ||
            `Could not send right now. Please email ${fallbackEmail}.`,
        );
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        return;
      }

      setStatus("success");
      setStatusMessage(
        data.message || "Thanks for reaching out! Your message has been sent.",
      );
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setStatusMessage(
        `Network error while sending. Please email ${fallbackEmail} directly.`,
      );
    }
  }

  return (
    <form
      className="rounded-xl border border-offwhite/20 bg-navy p-6 sm:p-8"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="space-y-5">
        {/* Hidden honeypot for spam bots */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor="contact-website">Website</label>
          <input
            autoComplete="off"
            id="contact-website"
            name="website"
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            type="text"
            value={website}
          />
        </div>

        <div>
          <label
            className="mb-2 block font-mono text-xs font-semibold tracking-wider text-offwhite uppercase"
            htmlFor="contact-name"
          >
            Name
          </label>
          <input
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            aria-invalid={Boolean(fieldErrors.name)}
            autoComplete="name"
            className="w-full rounded-md border border-offwhite/30 bg-navy px-4 py-3 text-sm text-offwhite placeholder:text-offwhite/45 focus:border-orange"
            disabled={status === "sending"}
            id="contact-name"
            maxLength={100}
            name="name"
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
            type="text"
            value={name}
          />
          {fieldErrors.name ? (
            <p
              className="mt-1.5 text-xs font-medium text-orange"
              id="contact-name-error"
              role="alert"
            >
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            className="mb-2 block font-mono text-xs font-semibold tracking-wider text-offwhite uppercase"
            htmlFor="contact-email"
          >
            Email
          </label>
          <input
            aria-describedby={
              fieldErrors.email ? "contact-email-error" : undefined
            }
            aria-invalid={Boolean(fieldErrors.email)}
            autoComplete="email"
            className="w-full rounded-md border border-offwhite/30 bg-navy px-4 py-3 text-sm text-offwhite placeholder:text-offwhite/45 focus:border-orange"
            disabled={status === "sending"}
            id="contact-email"
            maxLength={254}
            name="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            type="email"
            value={email}
          />
          {fieldErrors.email ? (
            <p
              className="mt-1.5 text-xs font-medium text-orange"
              id="contact-email-error"
              role="alert"
            >
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            className="mb-2 block font-mono text-xs font-semibold tracking-wider text-offwhite uppercase"
            htmlFor="contact-message"
          >
            Message
          </label>
          <textarea
            aria-describedby={
              fieldErrors.message ? "contact-message-error" : undefined
            }
            aria-invalid={Boolean(fieldErrors.message)}
            className="min-h-36 w-full resize-y rounded-md border border-offwhite/30 bg-navy px-4 py-3 text-sm leading-6 text-offwhite placeholder:text-offwhite/45 focus:border-orange"
            disabled={status === "sending"}
            id="contact-message"
            maxLength={2000}
            name="message"
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about your project, role, or question..."
            required
            rows={5}
            value={message}
          />
          {fieldErrors.message ? (
            <p
              className="mt-1.5 text-xs font-medium text-orange"
              id="contact-message-error"
              role="alert"
            >
              {fieldErrors.message}
            </p>
          ) : null}
        </div>

        <div className="pt-1">
          <PressButton
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-orange px-6 py-3.5 text-sm font-bold text-navy transition-opacity duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            disabled={status === "sending"}
            type="submit"
          >
            {status === "sending" ? (
              <>
                <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send aria-hidden="true" className="h-4 w-4" />
                <span>Send Message</span>
              </>
            )}
          </PressButton>
        </div>

        <div aria-live="polite" className="min-h-[2.75rem]" role="status">
          <AnimatePresence mode="wait">
            {status !== "idle" ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className={
                  status === "success"
                    ? "flex items-start gap-2.5 rounded-md border border-offwhite/35 bg-offwhite px-4 py-3 text-sm font-medium text-navy"
                    : status === "error"
                      ? "flex items-start gap-2.5 rounded-md border border-orange bg-navy px-4 py-3 text-sm font-medium text-orange"
                      : "flex items-start gap-2.5 rounded-md border border-offwhite/25 bg-navy px-4 py-3 text-sm text-offwhite/85"
                }
                exit={{ opacity: 0, y: -6 }}
                initial={{ opacity: 0, y: 6 }}
                key={status}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {status === "success" ? (
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                  />
                ) : status === "error" ? (
                  <AlertCircle
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                  />
                ) : (
                  <Loader2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-orange"
                  />
                )}
                <span>{statusMessage}</span>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}
