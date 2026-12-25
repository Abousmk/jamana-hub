"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { editorialViewport, fadeUp, staticFade } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import ScrollReveal from "@/components/ui/ScrollReveal";

const inputClass =
  "w-full rounded-lg border border-green-line bg-green-abyss px-4 py-3 font-body text-sm text-cream placeholder:text-cream/35 transition-[border-color,opacity] duration-300 focus-visible:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-deep";

const labelClass =
  "type-eyebrow mb-1.5 block";

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function MediaContactForm() {
  const { t, lang } = useLang();
  const reducedMotion = useReducedMotion();
  const c = t.mediaPage.contact;

  const [form, setForm] = useState({
    name: "",
    email: "",
    type: c.types[0].value,
    message: "",
  });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [open, setOpen] = useState(false);

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.name.trim()) {
      setStatus("error");
      setErrorMsg(c.errors.name);
      return;
    }
    if (!isValidEmail(form.email.trim())) {
      setStatus("error");
      setErrorMsg(c.errors.email);
      return;
    }
    if (!form.message.trim()) {
      setStatus("error");
      setErrorMsg(c.errors.message);
      return;
    }
    if (!consent) {
      setStatus("error");
      setErrorMsg(c.errors.consent);
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          type: form.type,
          message: form.message.trim(),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || c.errors.generic);
      }

      setStatus("success");
      setConsent(false);
      setForm({ name: "", email: "", type: c.types[0].value, message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || c.errors.generic);
    }
  };

  return (
    <motion.div
      variants={reducedMotion ? staticFade : fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={editorialViewport}
      transition={reducedMotion ? { duration: 0, delay: 0 } : undefined}
      className="mt-14 w-full min-w-0 max-w-2xl overflow-x-clip rounded-xl border border-gold/20 bg-green-deep p-5 text-left sm:p-6 md:mt-16 md:p-8"
    >
      <h2 className="font-display text-[clamp(1.35rem,2.5vw,1.75rem)] leading-tight text-cream">
        {c.title}
      </h2>
      <ScrollReveal
        className="type-body type-measure type-stack-copy"
        highlightColor="#C8A951"
        mode="auto"
      >
        {c.intro}
      </ScrollReveal>

      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-gold/40 px-6 py-3 font-util text-[0.75rem] uppercase tracking-[0.14em] text-cream/90 transition-[background-color,color,border-color] duration-300 hover:border-gold hover:bg-gold hover:text-green-abyss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-deep"
        >
          {c.collaborate}
        </button>
      ) : null}

      {open ? (
      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className={labelClass}>
              {c.fields.name}
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={update("name")}
              className={inputClass}
              disabled={status === "loading"}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className={labelClass}>
              {c.fields.email}
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={update("email")}
              className={inputClass}
              disabled={status === "loading"}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-type" className={labelClass}>
            {c.fields.type}
          </label>
          <select
            id="contact-type"
            name="type"
            value={form.type}
            onChange={update("type")}
            className={inputClass}
            disabled={status === "loading"}
          >
            {c.types.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClass}>
            {c.fields.message}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={form.message}
            onChange={update("message")}
            className={`${inputClass} resize-y min-h-[120px]`}
            disabled={status === "loading"}
          />
        </div>

        <div className="flex items-start gap-3">
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (status !== "idle") setStatus("idle");
            }}
            disabled={status === "loading"}
            className="mt-1 h-4 w-4 shrink-0 rounded border-green-line bg-green-abyss text-gold accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-deep"
            required
            aria-required="true"
          />
          <label
            htmlFor="contact-consent"
            className="type-body [overflow-wrap:anywhere]"
          >
            {c.consent.before}
            <Link
              href={withLocale("/confidentialite", lang)}
              className="text-gold underline decoration-gold/40 underline-offset-2 transition-colors hover:text-gold-light hover:decoration-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {c.consent.link}
            </Link>
            {c.consent.after}
          </label>
        </div>

        {status === "success" ? (
          <p className="font-body text-sm text-gold-light" role="status">
            {c.success}
          </p>
        ) : null}

        {status === "error" && errorMsg ? (
          <p className="font-body text-sm text-red-400/90" role="alert">
            {errorMsg}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-3.5 font-util text-xs font-semibold uppercase tracking-[0.14em] text-green-abyss transition-[transform,opacity] duration-300 hover:scale-[1.02] hover:shadow-[0_0_28px_rgba(200,169,81,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-deep active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? c.sending : c.submit}
        </button>
      </form>
      ) : null}
    </motion.div>
  );
}
