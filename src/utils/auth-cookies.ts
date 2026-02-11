import type { Session } from "@supabase/supabase-js";

const ACCESS_TOKEN_COOKIE = "sb-access-token";
const REFRESH_TOKEN_COOKIE = "sb-refresh-token";

function isBrowser() {
  return typeof document !== "undefined";
}

function getBaseCookieOptions() {
  const isSecure =
    typeof window !== "undefined" && window.location.protocol === "https:";
  return [
    "Path=/",
    "SameSite=Lax",
    isSecure ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");
}

function writeCookie(name: string, value: string, maxAgeSeconds?: number) {
  if (!isBrowser()) return;
  const options = getBaseCookieOptions();
  const maxAge = typeof maxAgeSeconds === "number" ? `; Max-Age=${maxAgeSeconds}` : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; ${options}${maxAge}`;
}

function deleteCookie(name: string) {
  if (!isBrowser()) return;
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export function setAuthCookies(session: Session | null) {
  if (!isBrowser()) return;

  if (!session) {
    clearAuthCookies();
    return;
  }

  const { access_token, refresh_token, expires_in } = session;
  writeCookie(ACCESS_TOKEN_COOKIE, access_token, expires_in);
  writeCookie(REFRESH_TOKEN_COOKIE, refresh_token, 60 * 60 * 24 * 30);
}

export function clearAuthCookies() {
  deleteCookie(ACCESS_TOKEN_COOKIE);
  deleteCookie(REFRESH_TOKEN_COOKIE);
}
