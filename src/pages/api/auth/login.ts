import type { APIRoute } from "astro";

export const prerender = false;

export const POST: APIRoute = async ({ request, locals, redirect }) => {
  const formData = await request.formData();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!email || !email.includes("@")) {
    return redirect("/login?error=Please+enter+a+valid+email+address", 303);
  }

  const { error } = await locals.supabase.auth.signInWithOtp({
    email,
    options: {
      // Creates the account automatically on first OTP login
      shouldCreateUser: true,
    },
  });

  if (error) {
    return redirect(`/login?error=${encodeURIComponent(error.message)}`, 303);
  }

  const message = import.meta.env.DEV
    ? "Code sent. Check local Mailpit (127.0.0.1:54324)."
    : "Code sent. Check your inbox.";

  return redirect(
    `/login?step=verify&email=${encodeURIComponent(email)}&message=${encodeURIComponent(message)}`,
    303
  );
};
