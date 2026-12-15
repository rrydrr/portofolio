"use client";

import { useState, type FormEvent } from "react";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react/ssr";

export type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

type ContactFormProps = {
  onSubmitValues?: (values: ContactFormValues) => void;
  className?: string;
};

export function ContactForm({
  onSubmitValues,
  className = "",
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmitValues?.({ name, email, message });
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col gap-5 rounded-2xl border border-foreground/10 p-6 sm:p-8 ${className}`}
    >
      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-name"
          className="font-mono text-xs uppercase tracking-wider text-foreground/70"
        >
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (submitted) setSubmitted(false);
          }}
          placeholder="Your name"
          className="h-11 rounded-lg border border-foreground/15 bg-background px-3.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-foreground/40 focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-email"
          className="font-mono text-xs uppercase tracking-wider text-foreground/70"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (submitted) setSubmitted(false);
          }}
          placeholder="you@example.com"
          className="h-11 rounded-lg border border-foreground/15 bg-background px-3.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-foreground/40 focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="font-mono text-xs uppercase tracking-wider text-foreground/70"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (submitted) setSubmitted(false);
          }}
          placeholder="Tell me about your project or idea..."
          className="resize-y rounded-lg border border-foreground/15 bg-background p-3.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-foreground/40 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Send Message
          <PaperPlaneTiltIcon size={16} aria-hidden="true" />
        </button>

        {submitted && (
          <p role="status" className="font-mono text-xs text-foreground/70">
            Message prepared. Thanks for reaching out!
          </p>
        )}
      </div>
    </form>
  );
}
