// Contact request client for "Let's talk".
// Posts JSON as text/plain to a Google Apps Script web app (PUBLIC_CONTACT_ENDPOINT)
// so browsers skip CORS preflight requests. Never hardcode URLs, keys, or IDs.

export const ALLOWED_INTERESTS = [
  "AI Applications for Business",
  "Cloud Services",
  "Cyber Security",
  "Not sure yet",
] as const;

export type InterestOption = (typeof ALLOWED_INTERESTS)[number];

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  interests: string[];
  message: string;
  consent: true;
  timezone: "Asia/Jakarta";
  sourcePath: string;
  submittedAt: string;
  honeypot: string;
}

export type ContactResult =
  | {
      ok: true;
      duplicate?: boolean;
      simulated?: boolean;
    }
  | {
      ok: false;
      error: string;
      networkError?: boolean;
    };

const ENDPOINT = import.meta.env.PUBLIC_CONTACT_ENDPOINT?.trim() ?? "";

export const isContactEndpointConfigured = (): boolean => ENDPOINT.length > 0;

export async function submitCallbackRequest(
  payload: ContactPayload,
): Promise<ContactResult> {
  if (!ENDPOINT) {
    if (import.meta.env.DEV) {
      await new Promise((resolve) => setTimeout(resolve, 420));
      return { ok: true, simulated: true };
    }
    return {
      ok: false,
      error:
        "Contact requests are unavailable right now. Please email us directly at info@klaudsense.co.id.",
    };
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return {
        ok: false,
        error:
          "We could not send your request right now. Please try again or email info@klaudsense.co.id.",
        networkError: true,
      };
    }

    let data: unknown;
    try {
      data = await res.json();
    } catch {
      return {
        ok: false,
        error:
          "We received an unexpected response. Please try again or email info@klaudsense.co.id.",
        networkError: true,
      };
    }

    if (
      typeof data === "object" &&
      data !== null &&
      "ok" in data &&
      (data as { ok: unknown }).ok === true
    ) {
      const okData = data as { duplicate?: boolean };
      return {
        ok: true,
        duplicate: Boolean(okData.duplicate),
      };
    }

    const errMsg =
      typeof data === "object" &&
      data !== null &&
      "error" in data &&
      typeof (data as { error: unknown }).error === "string" &&
      (data as { error: string }).error.trim()
        ? (data as { error: string }).error.trim()
        : "Could not submit your request. Please check your details and try again.";

    return { ok: false, error: errMsg };
  } catch {
    return {
      ok: false,
      error:
        "We could not connect right now. Please try again or email info@klaudsense.co.id.",
      networkError: true,
    };
  }
}
