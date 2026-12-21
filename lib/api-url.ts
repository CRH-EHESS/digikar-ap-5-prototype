/**
 * Base URL of the PostgREST API, without trailing slash.
 * Override with `NEXT_PUBLIC_API_URL` (inlined by Next.js at build time).
 */
export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "https://dgk-api.mixed3d.net"
).replace(/\/+$/, "");
