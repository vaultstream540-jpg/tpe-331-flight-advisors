import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { saveSiteSetting } from "@/lib/admin.functions";
import { IMAGE_LIBRARY } from "@/lib/images";
import { useSite, type AboutContent, type Business, type HomeContent, type Sections, type SeoContent } from "@/lib/site";
import { Field, PanelHeader, useAdminMutation } from "./ui";

const PHOTO_KEYS = Object.keys(IMAGE_LIBRARY);

function PhotoPicker({
  value,
  onChange,
  id,
}: {
  value: string;
  onChange: (v: string) => void;
  id: string;
}) {
  return (
    <div className="space-y-2">
      <Input id={id} value={value} onChange={(e) => onChange(e.target.value)} />
      <div className="flex flex-wrap gap-1">
        {PHOTO_KEYS.map((k) => (
          <Button
            key={k}
            type="button"
            size="sm"
            variant={value === k ? "gold" : "outline"}
            onClick={() => onChange(k)}
          >
            {k}
          </Button>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Pick a key above or paste a full https photo URL. The homepage and About page show the
        Merlin, Twin Commander and MU-2 photographs.
      </p>
    </div>
  );
}

function Card({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-border bg-card p-4 shadow-sm">
      <h2 className="font-display text-lg font-semibold text-navy">{title}</h2>
      {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function HomeForm({ value }: { value: HomeContent }) {
  const [draft, setDraft] = useState({
    heading: String(value.heading ?? ""),
    headline: String(value.headline ?? ""),
    supporting: String(value.supporting ?? ""),
    hero_image: String(value.hero_image ?? ""),
  });
  const save = useAdminMutation(useServerFn(saveSiteSetting), {
    success: "Homepage saved",
    invalidate: [["site"]],
  });
  return (
    <Card title="Homepage" description="The first thing a visitor reads.">
      <Field label="Heading" htmlFor="home-heading">
        <Input
          id="home-heading"
          value={draft.heading}
          onChange={(e) => setDraft({ ...draft, heading: e.target.value })}
        />
      </Field>
      <Field label="Headline" htmlFor="home-headline">
        <Textarea
          id="home-headline"
          className="min-h-20"
          value={draft.headline}
          onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
        />
      </Field>
      <Field label="Supporting paragraph" htmlFor="home-supporting">
        <Textarea
          id="home-supporting"
          className="min-h-28"
          value={draft.supporting}
          onChange={(e) => setDraft({ ...draft, supporting: e.target.value })}
        />
      </Field>
      <Field label="Hero photograph" htmlFor="home-hero">
        <PhotoPicker
          id="home-hero"
          value={draft.hero_image}
          onChange={(hero_image) => setDraft({ ...draft, hero_image })}
        />
      </Field>
      <Button
        size="sm"
        variant="navy"
        disabled={save.isPending}
        onClick={() => save.mutate({ key: "home", value: draft })}
      >
        Save homepage
      </Button>
    </Card>
  );
}

function AboutForm({ value }: { value: AboutContent }) {
  const [draft, setDraft] = useState({
    heading: String(value.heading ?? ""),
    body: String(value.body ?? ""),
    image: String(value.image ?? ""),
  });
  const save = useAdminMutation(useServerFn(saveSiteSetting), {
    success: "About page saved",
    invalidate: [["site"]],
  });
  return (
    <Card title="About page" description="Your background, licences and how you work.">
      <Field label="Heading" htmlFor="about-heading">
        <Input
          id="about-heading"
          value={draft.heading}
          onChange={(e) => setDraft({ ...draft, heading: e.target.value })}
        />
      </Field>
      <Field label="Body" htmlFor="about-body" hint="Plain text. Blank lines become paragraphs.">
        <Textarea
          id="about-body"
          className="min-h-64"
          value={draft.body}
          onChange={(e) => setDraft({ ...draft, body: e.target.value })}
        />
      </Field>
      <Field label="Photograph" htmlFor="about-image">
        <PhotoPicker
          id="about-image"
          value={draft.image}
          onChange={(image) => setDraft({ ...draft, image })}
        />
      </Field>
      <Button
        size="sm"
        variant="navy"
        disabled={save.isPending}
        onClick={() => save.mutate({ key: "about", value: draft })}
      >
        Save About page
      </Button>
    </Card>
  );
}

function BusinessForm({ value }: { value: Business }) {
  const [draft, setDraft] = useState<Business>({
    ...value,
    socials: { ...value.socials },
  });
  const save = useAdminMutation(useServerFn(saveSiteSetting), {
    success: "Contact details saved",
    invalidate: [["site"]],
  });
  const set = (patch: Partial<Business>) => setDraft({ ...draft, ...patch });
  const setSocial = (key: keyof Business["socials"], v: string) =>
    setDraft({ ...draft, socials: { ...draft.socials, [key]: v } });

  return (
    <Card title="Contact details" description="Used in the header, footer, contact page and email notifications.">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Business name" htmlFor="b-name">
          <Input id="b-name" value={draft.name} onChange={(e) => set({ name: e.target.value })} />
        </Field>
        <Field label="Tagline" htmlFor="b-tagline">
          <Input
            id="b-tagline"
            value={draft.tagline}
            onChange={(e) => set({ tagline: e.target.value })}
          />
        </Field>
        <Field label="Email" htmlFor="b-email">
          <Input
            id="b-email"
            type="email"
            value={draft.email}
            onChange={(e) => set({ email: e.target.value })}
          />
        </Field>
        <Field label="Phone" htmlFor="b-phone">
          <Input id="b-phone" value={draft.phone} onChange={(e) => set({ phone: e.target.value })} />
        </Field>
        <Field
          label="WhatsApp number"
          htmlFor="b-wa"
          hint="Leave empty to hide the WhatsApp button on the contact page."
        >
          <Input
            id="b-wa"
            value={draft.whatsapp}
            onChange={(e) => set({ whatsapp: e.target.value })}
          />
        </Field>
        <Field label="Location" htmlFor="b-loc">
          <Input
            id="b-loc"
            value={draft.location}
            onChange={(e) => set({ location: e.target.value })}
          />
        </Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Facebook URL" htmlFor="b-fb">
          <Input
            id="b-fb"
            value={draft.socials.facebook ?? ""}
            onChange={(e) => setSocial("facebook", e.target.value)}
          />
        </Field>
        <Field label="LinkedIn URL" htmlFor="b-li">
          <Input
            id="b-li"
            value={draft.socials.linkedin ?? ""}
            onChange={(e) => setSocial("linkedin", e.target.value)}
          />
        </Field>
        <Field label="Instagram URL" htmlFor="b-ig">
          <Input
            id="b-ig"
            value={draft.socials.instagram ?? ""}
            onChange={(e) => setSocial("instagram", e.target.value)}
          />
        </Field>
        <Field label="X URL" htmlFor="b-x">
          <Input id="b-x" value={draft.socials.x ?? ""} onChange={(e) => setSocial("x", e.target.value)} />
        </Field>
      </div>
      <Button
        size="sm"
        variant="navy"
        disabled={save.isPending}
        onClick={() => save.mutate({ key: "business", value: draft })}
      >
        Save contact details
      </Button>
    </Card>
  );
}

function SeoForm({ value }: { value: SeoContent }) {
  const [draft, setDraft] = useState({
    title: String(value.title ?? ""),
    description: String(value.description ?? ""),
    keywords: String(value.keywords ?? ""),
  });
  const save = useAdminMutation(useServerFn(saveSiteSetting), {
    success: "Search settings saved",
    invalidate: [["site"]],
  });
  return (
    <Card
      title="Search settings"
      description="The default page title and description search engines show for the homepage."
    >
      <Field label="Page title" htmlFor="seo-title" hint="Aim for under 60 characters.">
        <Input
          id="seo-title"
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
        />
      </Field>
      <Field label="Meta description" htmlFor="seo-desc" hint="Aim for 150 to 160 characters.">
        <Textarea
          id="seo-desc"
          className="min-h-20"
          value={draft.description}
          onChange={(e) => setDraft({ ...draft, description: e.target.value })}
        />
      </Field>
      <Field label="Keywords" htmlFor="seo-kw" hint="Comma separated.">
        <Textarea
          id="seo-kw"
          className="min-h-20"
          value={draft.keywords}
          onChange={(e) => setDraft({ ...draft, keywords: e.target.value })}
        />
      </Field>
      <Button
        size="sm"
        variant="navy"
        disabled={save.isPending}
        onClick={() => save.mutate({ key: "seo", value: draft })}
      >
        Save search settings
      </Button>
    </Card>
  );
}

function SectionsForm({ value }: { value: Sections }) {
  const [draft, setDraft] = useState({
    show_highlights: value.show_highlights !== false,
    show_featured_reviews: value.show_featured_reviews !== false,
    show_cta: value.show_cta !== false,
  });
  const save = useAdminMutation(useServerFn(saveSiteSetting), {
    success: "Homepage sections saved",
    invalidate: [["site"]],
  });
  const rows: { key: keyof typeof draft; label: string; hint: string }[] = [
    { key: "show_highlights", label: "Experience highlights", hint: "The six figures on the homepage." },
    {
      key: "show_featured_reviews",
      label: "Featured reviews",
      hint: "Reviews you have marked as featured.",
    },
    { key: "show_cta", label: "Closing invitation", hint: "The band before the footer." },
  ];
  return (
    <Card title="Homepage sections" description="Turn blocks on or off without deleting them.">
      {rows.map((r) => (
        <div key={r.key} className="flex items-center justify-between gap-4 rounded-md bg-muted/50 p-3">
          <div>
            <p className="text-sm font-medium text-navy">{r.label}</p>
            <p className="text-xs text-muted-foreground">{r.hint}</p>
          </div>
          <Switch
            checked={draft[r.key]}
            onCheckedChange={(v) => setDraft({ ...draft, [r.key]: v })}
            aria-label={r.label}
          />
        </div>
      ))}
      <Button
        size="sm"
        variant="navy"
        disabled={save.isPending}
        onClick={() => save.mutate({ key: "sections", value: draft })}
      >
        Save sections
      </Button>
    </Card>
  );
}

export function ContentPanel() {
  const { business, home, about, seo, sections } = useSite();
  return (
    <div className="space-y-5">
      <PanelHeader
        title="Content and settings"
        description="Everything here publishes to the site as soon as you save it."
      />
      <HomeForm value={home} />
      <AboutForm value={about} />
      <BusinessForm value={business} />
      <SeoForm value={seo} />
      <SectionsForm value={sections} />
    </div>
  );
}
