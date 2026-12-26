import { createServerClient, parseCookieHeader } from "@supabase/ssr";
import type { AstroCookies } from "astro";

interface SupabaseEnv {
  SUPABASE_URL?: string;
  SUPABASE_PUBLISHABLE_KEY?: string;
}

/**
 * Creates a PER-REQUEST Supabase SSR client bound to this request's cookies.
 * Reads Cloudflare runtime env first, then falls back to Vite/Astro import.meta.env
 * so the exact same code works in local dev and Cloudflare production.
 */
export function createSupabaseServerClient(
  request: Request,
  cookies: AstroCookies,
  runtimeEnv?: SupabaseEnv
) {
  const url = runtimeEnv?.SUPABASE_URL ?? import.meta.env.SUPABASE_URL;
  const publishableKey =
    runtimeEnv?.SUPABASE_PUBLISHABLE_KEY ??
    import.meta.env.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY in environment."
    );
  }

  return createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return parseCookieHeader(request.headers.get("Cookie") ?? "").map(
          ({ name, value }) => ({ name, value: value ?? "" })
        );
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          cookies.set(name, value, {
            ...options,
            path: options?.path ?? "/",
            httpOnly: options?.httpOnly ?? true,
            sameSite: options?.sameSite ?? "lax",
          });
        });
      },
    },
  });
}
