import type { APIRoute } from "astro";

export const prerender = false;

export const POST: APIRoute = async ({ locals, redirect }) => {
  // 1. Revokes the session/refresh token on Supabase Auth backend
  // 2. Triggers @supabase/ssr setAll() -> emits Set-Cookie with Max-Age=0
  await locals.supabase.auth.signOut();

  return redirect("/", 303);
};
