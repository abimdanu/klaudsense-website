// Callback request client for "Let's talk".
// Posts JSON as text/plain to a Google Apps Script web app (PUBLIC_CONTACT_ENDPOINT)
// so browsers skip CORS preflight requests. Never hardcode URLs, keys, or IDs.

export type ContactChannel = "whatsapp" | "email";
export type PreferredTime = "morning" | "afternoon" | "any";

export interface CallbackPayload {
  name: string;
  channel: ContactChannel;
  contact: string;
  company: string;
  interest: string;
  message: string;
  preferredDay: string; // "any" or "YYYY-MM-DD" in Asia/Jakarta
  preferredTime: PreferredTime;
  consent: true;
  timezone: "Asia/Jakarta";
  sourcePath: string;
  submittedAt: string;
  honeypot: string;
}

export type CallbackResult =
  | {
      ok: true;
      duplicate?: boolean;
      simulated?: boolean;
      days?: number;
      window?: string;
    }
  | {
      ok: false;
      error: string;
      networkError?: boolean;
    };

const ENDPOINT = import.meta.env.PUBLIC_CONTACT_ENDPOINT?.trim() ?? "";

export const isContactEndpointConfigured = (): boolean => ENDPOINT.length > 0;

export async function submitCallbackRequest(
  payload: CallbackPayload,
): Promise<CallbackResult> {
  if (!ENDPOINT) {
    if (import.meta.env.DEV) {
      await new Promise((resolve) => setTimeout(resolve, 420));
      return { ok: true, simulated: true };
    }
    return {
      ok: false,
      error:
        "Callback requests are unavailable right now. Please reach us on WhatsApp or email info@klaudsense.co.id.",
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
          "We could not reach the callback service right now. Please try again or chat on WhatsApp.",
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
          "We received an unexpected response. Please try again or chat on WhatsApp.",
        networkError: true,
      };
    }

    if (
      typeof data === "object" &&
      data !== null &&
      "ok" in data &&
      (data as { ok: unknown }).ok === true
    ) {
      const okData = data as {
        duplicate?: boolean;
        days?: number;
        window?: string;
      };
      return {
        ok: true,
        duplicate: Boolean(okData.duplicate),
        days: okData.days,
        window: okData.window,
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
        "We could not connect right now. Please try again or reach us directly on WhatsApp.",
      networkError: true,
    };
  }
}
