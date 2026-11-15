import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowDown, ArrowUp, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  deleteCategory,
  deleteService,
  moveRecord,
  saveCategory,
  saveService,
} from "@/lib/admin.functions";
import { IMAGE_LIBRARY } from "@/lib/images";
import { useSite } from "@/lib/site";
import {
  ConfirmButton,
  Field,
  PanelHeader,
  useAdminMutation,
} from "./ui";

const PHOTO_KEYS = Object.keys(IMAGE_LIBRARY);
const nextOrder = (orders: number[]) => (orders.length ? Math.max(...orders) + 1 : 0);

type CatDraft = { id: string | null; title: string; description: string; image_key: string; sort_order: number };
type SvcDraft = {
  id: string | null;
  category_id: string;
  name: string;
  description: string;
  sort_order: number;
};

export function ServicesPanel() {
  const { categories } = useSite();
  const [catDraft, setCatDraft] = useState<CatDraft | null>(null);
  const [svcDraft, setSvcDraft] = useState<SvcDraft | null>(null);

  const saveCat = useAdminMutation(useServerFn(saveCategory), {
    success: "Category saved",
    invalidate: [["site"]],
  });
  const saveSvc = useAdminMutation(useServerFn(saveService), {
    success: "Service saved",
    invalidate: [["site"]],
  });
  const removeCat = useAdminMutation(useServerFn(deleteCategory), {
    success: "Category deleted",
    invalidate: [["site"]],
  });
  const removeSvc = useAdminMutation(useServerFn(deleteService), {
    success: "Service deleted",
    invalidate: [["site"]],
  });
  const move = useAdminMutation(useServerFn(moveRecord), {
    success: "Order updated",
    invalidate: [["site"]],
  });

  const openNewCategory = () =>
    setCatDraft({
      id: null,
      title: "",
      description: "",
      image_key: PHOTO_KEYS[0] ?? "",
      sort_order: nextOrder(categories.map((c) => c.sort_order)),
    });

  const openNewService = (categoryId: string) => {
    const cat = categories.find((c) => c.id === categoryId);
    setSvcDraft({
      id: null,
      category_id: categoryId,
      name: "",
      description: "",
      sort_order: nextOrder((cat?.services ?? []).map((s) => s.sort_order)),
    });
  };

  const commitCategory = () => {
    if (!catDraft) return;
    saveCat.mutate({
      id: catDraft.id ?? undefined,
      title: catDraft.title,
      description: catDraft.description,
      image_key: catDraft.image_key,
      sort_order: catDraft.sort_order,
    });
    setCatDraft(null);
  };

  const commitService = () => {
    if (!svcDraft) return;
    saveSvc.mutate({
      id: svcDraft.id ?? undefined,
      category_id: svcDraft.category_id,
      name: svcDraft.name,
      description: svcDraft.description,
      sort_order: svcDraft.sort_order,
    });
    setSvcDraft(null);
  };

  return (
    <div className="space-y-5">
      <PanelHeader
        title="Services"
        description="Categories and the services listed under each. The order here is the order on the site."
      >
        <Button size="sm" variant="navy" onClick={openNewCategory}>
          <Plus className="h-4 w-4" />
          Add category
        </Button>
      </PanelHeader>

      {catDraft && (
        <div className="space-y-3 rounded-lg border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-navy">{catDraft.id ? "Edit category" : "New category"}</h2>
            <Button size="icon-xs" variant="ghost" onClick={() => setCatDraft(null)} aria-label="Close">
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Title">
              <Input
                value={catDraft.title}
                onChange={(e) => setCatDraft({ ...catDraft, title: e.target.value })}
              />
            </Field>
            <Field label="Photograph" hint="Stored as a library key or a full https URL.">
              <Input
                value={catDraft.image_key}
                onChange={(e) => setCatDraft({ ...catDraft, image_key: e.target.value })}
              />
            </Field>
          </div>
          <div className="flex flex-wrap gap-1">
            {PHOTO_KEYS.map((k) => (
              <Button
                key={k}
                size="sm"
                variant={catDraft.image_key === k ? "gold" : "outline"}
                onClick={() => setCatDraft({ ...catDraft, image_key: k })}
              >
                {k}
              </Button>
            ))}
          </div>
          <Field label="Description">
            <Textarea
              value={catDraft.description}
              className="min-h-24"
              onChange={(e) => setCatDraft({ ...catDraft, description: e.target.value })}
            />
          </Field>
          <Button size="sm" variant="navy" onClick={commitCategory} disabled={saveCat.isPending}>
            Save category
          </Button>
        </div>
      )}

      {categories.map((cat, index) => (
        <section key={cat.id} className="rounded-lg border border-border bg-card p-4 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-semibold text-navy">{cat.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{cat.description}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Photograph: {cat.image_key} · {cat.services.length} service
                {cat.services.length === 1 ? "" : "s"}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button
                size="icon-xs"
                variant="outline"
                aria-label="Move up"
                disabled={index === 0 || move.isPending}
                onClick={() => move.mutate({ table: "categories", id: cat.id, direction: "up" })}
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="icon-xs"
                variant="outline"
                aria-label="Move down"
                disabled={index === categories.length - 1 || move.isPending}
                onClick={() => move.mutate({ table: "categories", id: cat.id, direction: "down" })}
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() =>
                  setCatDraft({
                    id: cat.id,
                    title: cat.title,
                    description: cat.description ?? "",
                    image_key: cat.image_key ?? "",
                    sort_order: cat.sort_order,
                  })
                }
              >
                Edit
              </Button>
              <ConfirmButton
                label="Delete"
                title="Delete this category?"
                description="Every service listed under it is deleted too. This cannot be undone."
                busy={removeCat.isPending}
                onConfirm={() => removeCat.mutate({ id: cat.id })}
              />
            </div>
          </div>

          <ul className="mt-3 divide-y divide-border border-t border-border">
            {cat.services.map((svc, sIndex) => (
              <li key={svc.id} className="flex flex-wrap items-start justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-navy">{svc.name}</p>
                  {svc.description && (
                    <p className="mt-0.5 text-sm text-muted-foreground">{svc.description}</p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Button
                    size="icon-xs"
                    variant="outline"
                    aria-label="Move up"
                    disabled={sIndex === 0 || move.isPending}
                    onClick={() => move.mutate({ table: "services", id: svc.id, direction: "up" })}
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="icon-xs"
                    variant="outline"
                    aria-label="Move down"
                    disabled={sIndex === cat.services.length - 1 || move.isPending}
                    onClick={() => move.mutate({ table: "services", id: svc.id, direction: "down" })}
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      setSvcDraft({
                        id: svc.id,
                        category_id: cat.id,
                        name: svc.name,
                        description: svc.description ?? "",
                        sort_order: svc.sort_order,
                      })
                    }
                  >
                    Edit
                  </Button>
                  <ConfirmButton
                    label="Delete"
                    title="Delete this service?"
                    description="It is removed from the Services page permanently."
                    busy={removeSvc.isPending}
                    onConfirm={() => removeSvc.mutate({ id: svc.id })}
                  />
                </div>
              </li>
            ))}
          </ul>

          <Button size="sm" variant="outline" className="mt-3" onClick={() => openNewService(cat.id)}>
            <Plus className="h-3.5 w-3.5" />
            Add service
          </Button>
        </section>
      ))}

      {svcDraft && (
        <div className="space-y-3 rounded-lg border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-navy">{svcDraft.id ? "Edit service" : "New service"}</h2>
            <Button size="icon-xs" variant="ghost" onClick={() => setSvcDraft(null)} aria-label="Close">
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
          <Field label="Name">
            <Input
              value={svcDraft.name}
              onChange={(e) => setSvcDraft({ ...svcDraft, name: e.target.value })}
            />
          </Field>
          <Field label="Description">
            <Textarea
              value={svcDraft.description}
              className="min-h-24"
              onChange={(e) => setSvcDraft({ ...svcDraft, description: e.target.value })}
            />
          </Field>
          <Button size="sm" variant="navy" onClick={commitService} disabled={saveSvc.isPending}>
            Save service
          </Button>
        </div>
      )}
    </div>
  );
}
