import { defineMiddleware } from "astro:middleware";
import { createSupabaseServerClient } from "./lib/supabase-server";

const PROTECTED_PREFIXES = ["/dashboard"];

export const onRequest = defineMiddleware(async (context, next) => {
  // Never touch Supabase or cookies for static build-time pages (/, /work, /about)
  if (context.isPrerendered) {
    return next();
  }

  const supabase = createSupabaseServerClient(
    context.request,
    context.cookies,
    context.locals.runtime?.env
  );

  // Verify the JWT with Supabase Auth (getUser() validates server-side;
  // getSession() only reads the cookie without verifying it).
  const {
    data: { user },
  } = await supabase.auth.getUser();

  context.locals.supabase = supabase;
  context.locals.user = user;

  const isProtected = PROTECTED_PREFIXES.some((prefix) =>
    context.url.pathname.startsWith(prefix)
  );

  if (isProtected && !user) {
    return context.redirect("/login");
  }

  return next();
});
