import { createHash } from "node:crypto";
import { CONTACT_EMAIL } from "@/lib/legal";
import { TRAP, checkJoinRequest } from "@/lib/joinRequest";

const RESEND_URL = "https://api.resend.com/emails";
/** Resend accepts this sender without a domain, but only toward its account's own address. */
const DEFAULT_FROM = "Jamana Hub <onboarding@resend.dev>";

const MAX_BYTES = 16 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const PER_VISITOR = 5;
const PER_SERVER = 40;

const BUILDING = {
  etudes: "Études",
  carriere: "Carrière",
  projet: "Projet",
  entreprise: "Entreprise",
};

/** Recent submissions by address. Kept in memory, so each server instance counts its own. */
const recent = new Map();

function overLimit(ip, now) {
  let total = 0;
  for (const [key, times] of recent) {
    const kept = times.filter((time) => now - time < WINDOW_MS);
    if (kept.length) recent.set(key, kept);
    else recent.delete(key);
    total += kept.length;
  }
  const mine = recent.get(ip) ?? [];
  if (mine.length >= PER_VISITOR || total >= PER_SERVER) return true;
  recent.set(ip, [...mine, now]);
  return false;
}

const reply = (status, error) =>
  Response.json(error ? { ok: false, error } : { ok: true }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });

function sameOrigin(request) {
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  try {
    return new URL(request.headers.get("origin")).host === host;
  } catch {
    return false;
  }
}

/** Reads the body, and gives up as soon as it is larger than a real request. */
async function readJson(request) {
  if (!request.body) return null;
  const chunks = [];
  let size = 0;
  for await (const chunk of request.body) {
    size += chunk.byteLength;
    if (size > MAX_BYTES) return null;
    chunks.push(chunk);
  }
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    return data && typeof data === "object" && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** The message Jamana receives. Always in French, whatever the visitor's language. */
function compose(values, lang) {
  const rows = [
    ["Nom", values.name],
    ["Courriel", values.email],
    ["Bâtit", BUILDING[values.building]],
    ["Téléphone", values.phone || "Non indiqué"],
    ["Réseau", values.social || "Non indiqué"],
    ["Langue du site", lang === "en" ? "Anglais" : "Français"],
  ];
  const message = values.message || "Aucun message.";
  const cell = "padding:8px 16px 8px 0;border-bottom:1px solid #ddd;vertical-align:top;text-align:left";

  return {
    subject: `Demande d'adhésion\u00a0: ${values.name} (${BUILDING[values.building]})`,
    text: `${rows.map(([label, value]) => `${label}\u00a0: ${value}`).join("\n")}\n\nMessage\u00a0:\n${message}\n\nRéponds à ce courriel pour écrire directement à la personne.`,
    html: `<div style="font-family:Georgia,serif;font-size:16px;line-height:1.5;color:#0a1c15">
<h1 style="font-size:20px">Nouvelle demande d'adhésion</h1>
<table style="border-collapse:collapse">${rows
      .map(([label, value]) => `<tr><th style="${cell}">${label}</th><td style="${cell}">${escapeHtml(value)}</td></tr>`)
      .join("")}</table>
<h2 style="font-size:16px;margin-top:24px">Message</h2>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>
<p style="color:#555;font-size:14px">Réponds à ce courriel pour écrire directement à la personne.</p>
</div>`,
  };
}

/** True only when Resend confirms it accepted the email. */
async function send(values, lang) {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) {
    console.error("[join] RESEND_API_KEY is not set, so the request cannot be emailed.");
    return false;
  }

  const email = {
    from: process.env.RESEND_FROM?.trim() || DEFAULT_FROM,
    to: [CONTACT_EMAIL.toLowerCase()],
    reply_to: values.email,
    ...compose(values, lang),
  };
  const body = JSON.stringify(email);

  try {
    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "User-Agent": "jamana-hub-site",
        // Sending the same request again after a timeout does not email it twice.
        "Idempotency-Key": `join-${createHash("sha256").update(body).digest("hex")}`,
      },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    const result = await response.json().catch(() => null);
    if (response.ok && typeof result?.id === "string" && result.id) return true;
    // The provider's reason, without anything the visitor wrote.
    console.error("[join] Resend refused the email:", response.status, result?.name ?? "unknown error");
  } catch (error) {
    console.error("[join] Resend could not be reached:", error?.name ?? "unknown error");
  }
  return false;
}

export async function POST(request) {
  if (!sameOrigin(request)) return reply(403, "failed");
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, "failed");

  const data = await readJson(request);
  if (!data) return reply(400, "failed");
  // Reported as a failure, never as a false success, in case a browser filled it in.
  if (data[TRAP]) return reply(400, "failed");

  const { values, errors } = checkJoinRequest(data);
  if (Object.keys(errors).length) {
    return Response.json(
      { ok: false, error: "invalid", errors },
      { status: 422, headers: { "Cache-Control": "no-store" } },
    );
  }

  const ip =
    request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (overLimit(ip, Date.now())) return reply(429, "limited");

  return (await send(values, data.lang)) ? reply(200) : reply(502, "failed");
}
