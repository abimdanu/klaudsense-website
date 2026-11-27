/// <reference types="astro/client" />

// Augments Astro's ImportMetaEnv with public build-time environment variables.
// Never hardcode live URLs, keys, or calendar IDs in source files.
interface ImportMetaEnv {
  readonly PUBLIC_CONTACT_ENDPOINT?: string;
  readonly PUBLIC_WHATSAPP_NUMBER?: string;
  readonly PUBLIC_PRIVACY_URL?: string;
  readonly PUBLIC_RESPONSE_PROMISE?: string;
  readonly PUBLIC_BOOKING_ENDPOINT?: string;
}
