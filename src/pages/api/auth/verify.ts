import type { APIRoute } from "astro";

export const prerender = false;

export const POST: APIRoute = async ({ request, locals, redirect }) => {
  const formData = await request.formData();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const token = String(formData.get("token") ?? "").trim();

  if (!email || !token) {
    return redirect(
      `/login?step=verify&email=${encodeURIComponent(email)}&error=Email+and+OTP+code+are+required`,
      303
    );
  }

  const { error } = await locals.supabase.auth.verifyOtp({
    email,
    token,
    type: "email",
  });

  if (error) {
    return redirect(
      `/login?step=verify&email=${encodeURIComponent(email)}&error=${encodeURIComponent(error.message)}`,
      303
    );
  }

  // @supabase/ssr writes HttpOnly session cookies via Set-Cookie header
  return redirect("/dashboard", 303);
};
