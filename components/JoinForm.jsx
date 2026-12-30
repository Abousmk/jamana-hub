"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { CHOICES, LIMITS, TRAP, checkJoinRequest } from "@/lib/joinRequest";
import { CONTACT_EMAIL } from "@/lib/legal";
import { withLocale } from "@/lib/locale";

const FIELDS = ["name", "email", "building", "phone", "social", "message"];
const TIMEOUT_MS = 20_000;

const never = () => () => {};
const useHydrated = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );

function MailLink() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="text-link">
      {CONTACT_EMAIL}
    </a>
  );
}

function FieldError({ id, children }) {
  return children ? (
    <p id={id} className="form-error">
      {children}
    </p>
  ) : null;
}

export default function JoinForm({ heading }) {
  const { t, lang } = useLang();
  const f = t.postuler.form;
  const formRef = useRef(null);
  const doneRef = useRef(null);
  const ready = useHydrated();
  const [errors, setErrors] = useState({});
  // idle, sending, sent, failed or limited
  const [status, setStatus] = useState("idle");
  const sending = status === "sending";

  useEffect(() => {
    if (status !== "sent") return;
    // The message is much shorter than the form it replaces.
    doneRef.current?.scrollIntoView({ block: "center" });
    doneRef.current?.focus({ preventScroll: true });
  }, [status]);

  const explain = (field) => {
    const code = errors[field];
    return code ? (f.errors[code] ?? f.fix).replace("{max}", LIMITS[field]) : null;
  };

  const showErrors = (found) => {
    setErrors(found);
    setStatus("idle");
    const first = FIELDS.find((field) => found[field]);
    formRef.current?.querySelector(`[name="${first}"]`)?.focus();
  };

  const submit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const { errors: found } = checkJoinRequest(data);
    if (Object.keys(found).length) {
      showErrors(found);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.ok === true) setStatus("sent");
      else if (result?.error === "invalid" && result.errors) showErrors(result.errors);
      else setStatus(result?.error === "limited" ? "limited" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  // A corrected field stops being reported as soon as it is edited.
  const clear = (event) => {
    const { name } = event.target;
    if (!errors[name]) return;
    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const field = (name) => ({
    id: `join-${name}`,
    name,
    className: "field form-input",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `join-${name}-error` : undefined,
  });

  if (status === "sent") {
    return (
      <div className="form-panel" ref={doneRef} tabIndex={-1} role="status">
        <h2 className="title-m">{f.successTitle}</h2>
        <div className="join-dots" aria-hidden="true" />
        <p className="copy">{f.successBody}</p>
      </div>
    );
  }

  return (
    <div className="form-panel">
      <h2 className="title-m">{heading}</h2>
      <div className="join-dots" aria-hidden="true" />

      <form ref={formRef} className="form" method="post" noValidate onSubmit={submit} onInput={clear}>
        <div className="form-field">
          <label htmlFor="join-name">{f.name}</label>
          <input {...field("name")} type="text" autoComplete="name" required maxLength={LIMITS.name} />
          <FieldError id="join-name-error">{explain("name")}</FieldError>
        </div>

        <div className="form-field">
          <label htmlFor="join-email">{f.email}</label>
          <input
            {...field("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            maxLength={LIMITS.email}
          />
          <FieldError id="join-email-error">{explain("email")}</FieldError>
        </div>

        <fieldset
          className="form-field form-wide"
          role="radiogroup"
          aria-required="true"
          aria-invalid={errors.building ? true : undefined}
          aria-describedby={errors.building ? "join-building-error" : undefined}
        >
          <legend>{f.building}</legend>
          <div className="form-choices">
            {CHOICES.map((choice) => (
              <label key={choice} className="form-choice">
                <input type="radio" name="building" value={choice} required />
                <span>{f.choices[choice]}</span>
              </label>
            ))}
          </div>
          <FieldError id="join-building-error">{explain("building")}</FieldError>
        </fieldset>

        <div className="form-pair form-wide">
          <div className="form-field">
            <label htmlFor="join-phone">
              {f.phone} <span className="form-optional">({f.optional})</span>
            </label>
            <input {...field("phone")} type="tel" autoComplete="tel" maxLength={LIMITS.phone} />
            <FieldError id="join-phone-error">{explain("phone")}</FieldError>
          </div>
          <div className="form-field">
            <label htmlFor="join-social">
              {f.social} <span className="form-optional">({f.optional})</span>
            </label>
            <input
              {...field("social")}
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder={f.socialPlaceholder}
              maxLength={LIMITS.social}
            />
            <FieldError id="join-social-error">{explain("social")}</FieldError>
          </div>
        </div>

        <div className="form-field form-wide">
          <label htmlFor="join-message">
            {f.message} <span className="form-optional">({f.optional})</span>
          </label>
          <textarea {...field("message")} rows={3} maxLength={LIMITS.message} data-lenis-prevent />
          <FieldError id="join-message-error">{explain("message")}</FieldError>
        </div>

        <div className="form-trap" aria-hidden="true">
          <label htmlFor="join-ref">Jamana ref</label>
          <input id="join-ref" name={TRAP} type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="form-end form-wide">
          <div role="alert">
            {status === "failed" || status === "limited" ? (
              <p className="form-failure">
                {f[status]} <MailLink />.
              </p>
            ) : null}
          </div>
          {/* Off until the page is ready, so the browser never posts the form by itself. */}
          <button type="submit" className="btn form-submit" disabled={!ready} aria-disabled={sending}>
            {sending ? f.sending : f.submit}
          </button>
          <p className="note">
            {f.note}{" "}
            <Link href={withLocale("/confidentialite", lang)} className="text-link whitespace-nowrap">
              {f.privacy}
            </Link>
          </p>
          <noscript>
            <p className="note">
              {f.noScript} {CONTACT_EMAIL}.
            </p>
          </noscript>
        </div>
      </form>
    </div>
  );
}
