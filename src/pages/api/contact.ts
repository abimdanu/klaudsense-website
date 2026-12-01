import type { APIRoute } from "astro";
import nodemailer from "nodemailer";
import { ALLOWED_INTERESTS } from "../../lib/contact";

export const prerender = false;

const DEFAULT_NOTIFY_EMAIL = "abimanyu@klaudsense.co.id";
const DEFAULT_FROM = "Klaudsense Website <no-reply@klaudsense.co.id>";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_INTEREST_SET = new Set<string>(ALLOWED_INTERESTS);

interface ValidatedInquiry {
  name: string;
  company: string;
  workEmail: string;
  interests: string[];
  challenge: string;
  sourcePath: string;
  submittedAt: string;
}

const json = (body: Record<string, unknown>, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

const readEnv = (key: string): string => {
  const nodeProcess = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process;
  const runtimeVal = nodeProcess?.env?.[key];
  if (typeof runtimeVal === "string" && runtimeVal.trim()) {
    return runtimeVal.trim();
  }
  const astroVal = (import.meta.env as Record<string, unknown>)[key];
  return typeof astroVal === "string" ? astroVal.trim() : "";
};

const cleanSingleLine = (val: unknown, maxLen: number): string => {
  if (typeof val !== "string") return "";
  return val.replace(/[\r\n]+/g, " ").trim().slice(0, maxLen);
};

const cleanMultiline = (val: unknown, maxLen: number): string => {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
};

const escapeHtml = (str: string): string =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function validatePayload(
  raw: Record<string, unknown>,
): { ok: true; data: ValidatedInquiry } | { ok: false; error: string } {
  const name = cleanSingleLine(raw.name, 100);
  if (!name) {
    return { ok: false, error: "Please enter your name." };
  }

  const company = cleanSingleLine(raw.company, 120);
  if (!company) {
    return { ok: false, error: "Please enter your company name." };
  }

  const workEmail = cleanSingleLine(raw.workEmail ?? raw.email, 120);
  if (!workEmail || !EMAIL_RE.test(workEmail)) {
    return { ok: false, error: "Enter a valid work email address." };
  }

  if (raw.consent !== true) {
    return {
      ok: false,
      error: "Consent is required before sending a request.",
    };
  }

  if (raw.interests !== undefined && !Array.isArray(raw.interests)) {
    return { ok: false, error: "Invalid interest selection." };
  }

  const interests: string[] = [];
  for (const item of raw.interests ?? []) {
    const label = cleanSingleLine(item, 80);
    if (!label || !ALLOWED_INTEREST_SET.has(label)) {
      return { ok: false, error: "Invalid interest selection." };
    }
    if (!interests.includes(label)) {
      interests.push(label);
    }
  }

  const challenge = cleanMultiline(raw.challenge ?? raw.message, 1000);
  const sourcePath = cleanSingleLine(raw.sourcePath, 200) || "/";
  const rawSubmitted = cleanSingleLine(raw.submittedAt, 64);
  const submittedDate = rawSubmitted ? new Date(rawSubmitted) : new Date();
  const submittedAt = Number.isNaN(submittedDate.getTime())
    ? new Date().toISOString()
    : submittedDate.toISOString();

  return {
    ok: true,
    data: {
      name,
      company,
      workEmail,
      interests,
      challenge,
      sourcePath,
      submittedAt,
    },
  };
}

function formatWibTimestamp(iso: string): string {
  const formatted = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date(iso));
  return `${formatted} WIB`;
}

function buildEmailContent(data: ValidatedInquiry): {
  subject: string;
  text: string;
  html: string;
} {
  const interestText =
    data.interests.length > 0 ? data.interests.join(", ") : "Not specified";
  const challengeText = data.challenge || "None";
  const timestamp = `${formatWibTimestamp(data.submittedAt)} (${data.submittedAt})`;
  const subject = `New inquiry from ${data.name} (${data.company})`;

  const text = [
    "New Let's talk inquiry from klaudsense.co.id",
    "",
    `Name: ${data.name}`,
    `Company: ${data.company}`,
    `Work email: ${data.workEmail}`,
    `Interested in: ${interestText}`,
    `Challenge / message: ${challengeText}`,
    "",
    `Timestamp: ${timestamp}`,
    `Source page: ${data.sourcePath}`,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0b1020; line-height: 1.55;">
      <h2 style="margin: 0 0 16px; font-size: 18px;">New Let’s talk inquiry from klaudsense.co.id</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600; vertical-align: top;">Name</td><td style="padding: 6px 0;">${escapeHtml(data.name)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600; vertical-align: top;">Company</td><td style="padding: 6px 0;">${escapeHtml(data.company)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600; vertical-align: top;">Work email</td><td style="padding: 6px 0;">${escapeHtml(data.workEmail)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600; vertical-align: top;">Interested in</td><td style="padding: 6px 0;">${escapeHtml(interestText)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600; vertical-align: top;">Challenge / message</td><td style="padding: 6px 0; white-space: pre-wrap;">${escapeHtml(challengeText)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600; vertical-align: top;">Timestamp</td><td style="padding: 6px 0;">${escapeHtml(timestamp)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600; vertical-align: top;">Source page</td><td style="padding: 6px 0;">${escapeHtml(data.sourcePath)}</td></tr>
      </table>
    </div>
  `.trim();

  return { subject, text, html };
}

let cachedTransportKey = "";
let cachedTransport: ReturnType<typeof nodemailer.createTransport> | null = null;

function getTransporter(): ReturnType<typeof nodemailer.createTransport> | null {
  const host = readEnv("SMTP_HOST");
  const user = readEnv("SMTP_USER");
  const pass = readEnv("SMTP_PASS");
  if (!host || !user || !pass) return null;

  const port = Number(readEnv("SMTP_PORT")) || 587;
  const secureEnv = readEnv("SMTP_SECURE");
  const secure = secureEnv ? secureEnv === "true" : port === 465;

  const key = `${host}:${port}:${secure}:${user}`;
  if (!cachedTransport || cachedTransportKey !== key) {
    cachedTransport = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });
    cachedTransportKey = key;
  }
  return cachedTransport;
}

export const POST: APIRoute = async ({ request }) => {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request payload." }, 400);
  }

  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return json({ ok: false, error: "Invalid request payload." }, 400);
  }

  const payload = raw as Record<string, unknown>;

  // Silently accept filled honeypot submissions without sending email.
  if (typeof payload.honeypot === "string" && payload.honeypot.trim().length > 0) {
    return json({ ok: true });
  }

  const validated = validatePayload(payload);
  if (!validated.ok) {
    return json({ ok: false, error: validated.error }, 400);
  }

  const transporter = getTransporter();
  if (!transporter) {
    console.error("[api/contact] Missing SMTP configuration.");
    return json(
      {
        ok: false,
        error:
          "Contact service is unavailable right now. Please email info@klaudsense.co.id.",
      },
      500,
    );
  }

  const from = readEnv("SMTP_FROM") || DEFAULT_FROM;
  const to = readEnv("NOTIFY_EMAIL") || DEFAULT_NOTIFY_EMAIL;
  const { subject, text, html } = buildEmailContent(validated.data);

  try {
    await transporter.sendMail({
      from,
      to,
      replyTo: validated.data.workEmail,
      subject,
      text,
      html,
    });
    return json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown transport error";
    console.error(`[api/contact] Email delivery failed: ${message}`);
    return json(
      {
        ok: false,
        error:
          "We could not send your request right now. Please email info@klaudsense.co.id.",
      },
      500,
    );
  }
};
