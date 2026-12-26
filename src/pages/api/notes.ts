import type { APIRoute } from "astro";

export const prerender = false;

export const POST: APIRoute = async ({ request, locals, redirect }) => {
  const { user, supabase } = locals;
  if (!user) {
    return redirect("/login", 303);
  }

  const formData = await request.formData();
  const action = String(formData.get("_action") ?? "create");

  if (action === "delete") {
    const id = String(formData.get("id") ?? "");
    if (!id) {
      return redirect("/dashboard?error=Missing+note+id", 303);
    }

    // RLS enforces (select auth.uid()) = user_id even if someone spoofs an id
    const { error } = await supabase.from("notes").delete().eq("id", id);
    if (error) {
      return redirect(`/dashboard?error=${encodeURIComponent(error.message)}`, 303);
    }
    return redirect("/dashboard?message=Note+deleted", 303);
  }

  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const isPublic = formData.get("is_public") === "on";

  if (!title || title.length > 160) {
    return redirect("/dashboard?error=Title+must+be+1%E2%80%93160+characters", 303);
  }

  const { error } = await supabase.from("notes").insert({
    user_id: user.id,
    title,
    body,
    is_public: isPublic,
  });

  if (error) {
    return redirect(`/dashboard?error=${encodeURIComponent(error.message)}`, 303);
  }

  return redirect("/dashboard?message=Note+saved", 303);
};
