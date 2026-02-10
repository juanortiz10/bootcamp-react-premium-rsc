import { getRequest } from "./request-context";
import { getSupabaseServerClient } from "./supabase.server";

const ACCESS_TOKEN_COOKIE = "sb-access-token";
const REFRESH_TOKEN_COOKIE = "sb-refresh-token";

function parseCookies(cookieHeader: string) {
  const result: Record<string, string> = {};
  cookieHeader.split(";").forEach((cookie) => {
    const [rawName, ...rest] = cookie.trim().split("=");
    if (!rawName) return;
    result[rawName] = decodeURIComponent(rest.join("="));
  });
  return result;
}

export function getServerSessionTokens() {
  const request = getRequest();
  const cookieHeader = request.headers.get("cookie") ?? "";
  if (!cookieHeader) return null;

  const cookies = parseCookies(cookieHeader);
  const accessToken = cookies[ACCESS_TOKEN_COOKIE];
  const refreshToken = cookies[REFRESH_TOKEN_COOKIE];

  if (!accessToken) return null;

  return { accessToken, refreshToken };
}

export async function getServerUser() {
  const tokens = getServerSessionTokens();
  if (!tokens?.accessToken) return null;

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser(tokens.accessToken);

  if (error) {
    return null;
  }

  return data.user ?? null;
}
