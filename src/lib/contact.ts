// Contact request client for "Let's talk".
// Submits JSON to the internal Astro server endpoint (/api/contact).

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
    }
  | {
      ok: false;
      error: string;
      networkError?: boolean;
    };

const ENDPOINT = "/api/contact";

export async function submitCallbackRequest(
  payload: ContactPayload,
): Promise<ContactResult> {
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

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
      res.ok &&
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
