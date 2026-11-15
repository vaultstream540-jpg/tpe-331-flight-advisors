import { createMiddleware, createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";

/** Signed in and holding the admin role. Every handler below runs behind this. */
const adminOnly = createMiddleware({ type: "function" })
  .middleware([requireSupabaseAuth])
  .server(async ({ next, context }) => {
    const { data, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error || !data) throw new Error("Admin access required");
    return next();
  });

export const getAdminAccess = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    return { email: String(context.claims.email ?? ""), isAdmin: !!data };
  });

// ---------------------------------------------------------------- enquiries

export const listEnquiries = createServerFn({ method: "GET" })
  .middleware([adminOnly])
  .handler(async ({ context }) => {
    const sb = context.supabase;
    const enq = await sb
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    if (enq.error) throw new Error(enq.error.message);
    const ids = (enq.data ?? []).map((r) => r.id);
    const ass = ids.length
      ? await sb.from("lead_assessments").select("*").in("enquiry_id", ids)
      : { data: [] as never[] };
    const byId = new Map((ass.data ?? []).map((a) => [a.enquiry_id, a]));
    return (enq.data ?? []).map((r) => ({ ...r, assessment: byId.get(r.id) ?? null }));
  });

const ENQUIRY_STATUS = ["new", "contacted", "in_progress", "completed"] as const;

export const setEnquiryStatus = createServerFn({ method: "POST" })
  .middleware([adminOnly])
  .inputValidator(
    z.object({ id: z.string().uuid(), status: z.enum(ENQUIRY_STATUS) }),
  )
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("enquiries")
      .update({ status: data.status })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteEnquiry = createServerFn({ method: "POST" })
  .middleware([adminOnly])
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("enquiries").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

// ------------------------------------------------------------------ reviews

export const listReviews = createServerFn({ method: "GET" })
  .middleware([adminOnly])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) throw new Error(error.message);
    return data ?? [];
  });

export const updateReview = createServerFn({ method: "POST" })
  .middleware([adminOnly])
  .inputValidator(
    z.object({
      id: z.string().uuid(),
      customer_name: z.string().trim().min(1).max(100).optional(),
      company: z.string().trim().max(120).nullable().optional(),
      aircraft_type: z.string().trim().max(120).nullable().optional(),
      service_received: z.string().trim().max(160).optional(),
      rating: z.number().int().min(1).max(5).optional(),
      body: z.string().trim().min(1).max(3000).optional(),
      status: z.enum(["pending", "approved", "rejected"]).optional(),
      featured: z.boolean().optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const { id, ...rest } = data;
    const patch = Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== undefined));
    const { error } = await context.supabase
      .from("reviews")
      .update(patch as Database["public"]["Tables"]["reviews"]["Update"])
      .eq("id", id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteReview = createServerFn({ method: "POST" })
  .middleware([adminOnly])
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("reviews").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

// ---------------------------------------------------------------- bookings

export const listBookings = createServerFn({ method: "GET" })
  .middleware([adminOnly])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("consultation_bookings")
      .select("*")
      .order("starts_at", { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    return data ?? [];
  });

// ------------------------------------------------------- services / catalog

export const saveCategory = createServerFn({ method: "POST" })
  .middleware([adminOnly])
  .inputValidator(
    z.object({
      id: z.string().uuid().nullish(),
      title: z.string().trim().min(1).max(120),
      description: z.string().trim().max(1000),
      image_key: z.string().trim().max(120),
      sort_order: z.number().int().min(0).max(999),
    }),
  )
  .handler(async ({ data, context }) => {
    const { id, ...fields } = data;
    const q = id
      ? context.supabase.from("service_categories").update(fields).eq("id", id)
      : context.supabase.from("service_categories").insert(fields);
    const { error } = await q;
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteCategory = createServerFn({ method: "POST" })
  .middleware([adminOnly])
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("service_categories")
      .delete()
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const saveService = createServerFn({ method: "POST" })
  .middleware([adminOnly])
  .inputValidator(
    z.object({
      id: z.string().uuid().nullish(),
      category_id: z.string().uuid(),
      name: z.string().trim().min(1).max(120),
      description: z.string().trim().max(1000),
      sort_order: z.number().int().min(0).max(999),
    }),
  )
  .handler(async ({ data, context }) => {
    const { id, ...fields } = data;
    const q = id
      ? context.supabase.from("services").update(fields).eq("id", id)
      : context.supabase.from("services").insert(fields);
    const { error } = await q;
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteService = createServerFn({ method: "POST" })
  .middleware([adminOnly])
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("services").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const moveRecord = createServerFn({ method: "POST" })
  .middleware([adminOnly])
  .inputValidator(
    z.object({
      table: z.enum(["categories", "services"]),
      id: z.string().uuid(),
      direction: z.enum(["up", "down"]),
    }),
  )
  .handler(async ({ data, context }) => {
    const sb = context.supabase;
    const rows =
      data.table === "categories"
        ? await sb
            .from("service_categories")
            .select("id, sort_order")
            .order("sort_order", { ascending: true })
        : await sb
            .from("services")
            .select("id, sort_order")
            .order("sort_order", { ascending: true });
    if (rows.error) throw new Error(rows.error.message);
    const list = rows.data ?? [];
    const at = list.findIndex((r) => r.id === data.id);
    const swap = data.direction === "up" ? at - 1 : at + 1;
    if (at < 0 || swap < 0 || swap >= list.length) return { ok: true };
    const a = list[at];
    const b = list[swap];
    if (!a || !b) return { ok: true };
    const first =
      data.table === "categories"
        ? await sb.from("service_categories").update({ sort_order: b.sort_order }).eq("id", a.id)
        : await sb.from("services").update({ sort_order: b.sort_order }).eq("id", a.id);
    const second =
      data.table === "categories"
        ? await sb.from("service_categories").update({ sort_order: a.sort_order }).eq("id", b.id)
        : await sb.from("services").update({ sort_order: a.sort_order }).eq("id", b.id);
    if (first.error) throw new Error(first.error.message);
    if (second.error) throw new Error(second.error.message);
    return { ok: true };
  });

// ------------------------------------------------------------- site content

const businessSchema = z.object({
  name: z.string().trim().min(1).max(120),
  tagline: z.string().trim().max(160),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40),
  whatsapp: z.string().trim().max(40),
  location: z.string().trim().max(160),
  socials: z.object({
    facebook: z.string().trim().max(300).optional(),
    linkedin: z.string().trim().max(300).optional(),
    instagram: z.string().trim().max(300).optional(),
    x: z.string().trim().max(300).optional(),
  }),
});

const settingSchema = z.discriminatedUnion("key", [
  z.object({ key: z.literal("business"), value: businessSchema }),
  z.object({
    key: z.literal("home"),
    value: z.object({
      heading: z.string().trim().min(1).max(120),
      headline: z.string().trim().min(1).max(300),
      supporting: z.string().trim().max(1200),
      hero_image: z.string().trim().max(300),
    }),
  }),
  z.object({
    key: z.literal("about"),
    value: z.object({
      heading: z.string().trim().min(1).max(120),
      body: z.string().trim().min(1).max(8000),
      image: z.string().trim().max(300),
    }),
  }),
  z.object({
    key: z.literal("seo"),
    value: z.object({
      title: z.string().trim().min(1).max(120),
      description: z.string().trim().min(1).max(320),
      keywords: z.string().trim().max(600),
    }),
  }),
  z.object({
    key: z.literal("sections"),
    value: z.object({
      show_highlights: z.boolean(),
      show_featured_reviews: z.boolean(),
      show_cta: z.boolean(),
    }),
  }),
]);

export const saveSiteSetting = createServerFn({ method: "POST" })
  .middleware([adminOnly])
  .inputValidator(settingSchema)
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("site_settings")
      .upsert({ key: data.key, value: data.value, updated_at: new Date().toISOString() });
    if (error) throw new Error(error.message);
    return { ok: true };
  });
