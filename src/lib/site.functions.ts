import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export const getSiteContent = createServerFn({ method: "GET" }).handler(async () => {
  const sb = publicClient();
  const [settings, cats, svcs] = await Promise.all([
    sb.from("site_settings").select("key, value"),
    sb.from("service_categories").select("id, title, description, image_key, sort_order").order("sort_order"),
    sb.from("services").select("id, category_id, name, description, sort_order").order("sort_order"),
  ]);
  const map: Record<string, unknown> = {};
  for (const r of settings.data ?? []) map[r.key] = r.value;
  return {
    settings: map,
    categories: (cats.data ?? []).map((c) => ({ ...c, services: (svcs.data ?? []).filter((s) => s.category_id === c.id) })),
  };
});

export const getPublicReviews = createServerFn({ method: "GET" })
  .inputValidator((input: { featuredOnly?: boolean }) => ({ featuredOnly: !!input?.featuredOnly }))
  .handler(async ({ data }) => {
    const { data: rows } = await publicClient().rpc("get_public_reviews", { _featured_only: data.featuredOnly });
    return rows ?? [];
  });
