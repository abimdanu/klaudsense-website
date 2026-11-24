/// <reference types="astro/client" />

// Augments Astro's ImportMetaEnv with our one public env var. The booking module
// reads it at runtime; when unset it falls back to sample data. Never hardcode the URL.
interface ImportMetaEnv {
  readonly PUBLIC_BOOKING_ENDPOINT?: string;
}
