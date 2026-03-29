import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, Pencil, Plus, Settings, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend.d";
import { useActor } from "../hooks/useActor";
import { useGetAllProducts } from "../hooks/useQueries";

export interface HeroContent {
  tagline: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  primaryLabel: string;
  secondaryLabel: string;
}

export interface CategoriesContent {
  labels: [string, string, string];
}

export const DEFAULT_HERO: HeroContent = {
  tagline: "New Season Collection",
  titleLine1: "Beautiful Objects",
  titleLine2: "For Everyday Living",
  subtitle:
    "Thoughtfully sourced pieces that bring warmth, function, and enduring style to your home.",
  primaryLabel: "Shop Now",
  secondaryLabel: "Explore Categories",
};

export const DEFAULT_CATEGORIES: CategoriesContent = {
  labels: ["Bedding", "Kitchenware", "Art Prints"],
};

interface ProductFormState {
  name: string;
  description: string;
  price: string;
  imageUrl: string;
}

const emptyForm: ProductFormState = {
  name: "",
  description: "",
  price: "",
  imageUrl: "",
};

function HeroTab({
  hero,
  onSave,
}: {
  hero: HeroContent;
  onSave: (h: HeroContent) => void;
}) {
  const [form, setForm] = useState<HeroContent>(hero);

  function set(key: keyof HeroContent, val: string) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  function handleSave() {
    onSave(form);
    toast.success("Hero content saved");
  }

  return (
    <div className="space-y-4 py-2">
      <div className="space-y-1.5">
        <Label htmlFor="tagline">Tagline (small text above title)</Label>
        <Input
          id="tagline"
          data-ocid="admin.hero.tagline.input"
          value={form.tagline}
          onChange={(e) => set("tagline", e.target.value)}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="titleLine1">Title – Line 1</Label>
        <Input
          id="titleLine1"
          data-ocid="admin.hero.title1.input"
          value={form.titleLine1}
          onChange={(e) => set("titleLine1", e.target.value)}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="titleLine2">Title – Line 2</Label>
        <Input
          id="titleLine2"
          data-ocid="admin.hero.title2.input"
          value={form.titleLine2}
          onChange={(e) => set("titleLine2", e.target.value)}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="subtitle">Subtitle</Label>
        <Textarea
          id="subtitle"
          data-ocid="admin.hero.subtitle.textarea"
          rows={3}
          value={form.subtitle}
          onChange={(e) => set("subtitle", e.target.value)}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="primaryLabel">Primary Button</Label>
          <Input
            id="primaryLabel"
            data-ocid="admin.hero.primary_btn.input"
            value={form.primaryLabel}
            onChange={(e) => set("primaryLabel", e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="secondaryLabel">Secondary Button</Label>
          <Input
            id="secondaryLabel"
            data-ocid="admin.hero.secondary_btn.input"
            value={form.secondaryLabel}
            onChange={(e) => set("secondaryLabel", e.target.value)}
          />
        </div>
      </div>
      <Button
        className="w-full"
        data-ocid="admin.hero.save_button"
        onClick={handleSave}
      >
        Save Hero
      </Button>
    </div>
  );
}

function ProductForm({
  initial,
  onSubmit,
  onCancel,
  isLoading,
}: {
  initial?: ProductFormState;
  onSubmit: (f: ProductFormState) => void;
  onCancel: () => void;
  isLoading: boolean;
}) {
  const [form, setForm] = useState<ProductFormState>(initial ?? emptyForm);

  function set(key: keyof ProductFormState, val: string) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  return (
    <div className="space-y-3 border border-border rounded-sm p-4 bg-ivory-dark">
      <div className="space-y-1">
        <Label>Name</Label>
        <Input
          data-ocid="admin.product.name.input"
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Product name"
        />
      </div>
      <div className="space-y-1">
        <Label>Description</Label>
        <Textarea
          data-ocid="admin.product.description.textarea"
          rows={2}
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Short description"
        />
      </div>
      <div className="space-y-1">
        <Label>Price (USD)</Label>
        <Input
          data-ocid="admin.product.price.input"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={(e) => set("price", e.target.value)}
          placeholder="0.00"
        />
      </div>
      <div className="space-y-1">
        <Label>Image URL</Label>
        <Input
          data-ocid="admin.product.image_url.input"
          value={form.imageUrl}
          onChange={(e) => set("imageUrl", e.target.value)}
          placeholder="https://... or /assets/..."
        />
      </div>
      <div className="flex gap-2">
        <Button
          className="flex-1"
          data-ocid="admin.product.submit_button"
          onClick={() => onSubmit(form)}
          disabled={isLoading}
        >
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          {isLoading ? "Saving..." : "Save"}
        </Button>
        <Button
          variant="outline"
          data-ocid="admin.product.cancel_button"
          onClick={onCancel}
          disabled={isLoading}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function ProductsTab() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { data: products = [], isLoading } = useGetAllProducts();
  const [addOpen, setAddOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function refetch() {
    await queryClient.invalidateQueries({ queryKey: ["products"] });
  }

  async function handleAdd(form: ProductFormState) {
    if (!actor) return;
    setSaving(true);
    try {
      const id = Date.now().toString();
      await actor.addProduct(id, {
        name: form.name,
        description: form.description,
        price: BigInt(Math.round(Number(form.price) * 100)),
        imageUrl: form.imageUrl,
      });
      await refetch();
      setAddOpen(false);
      toast.success("Product added");
    } catch {
      toast.error("Failed to add product");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate(id: string, form: ProductFormState) {
    if (!actor) return;
    setSaving(true);
    try {
      await actor.updateProduct(id, {
        name: form.name,
        description: form.description,
        price: BigInt(Math.round(Number(form.price) * 100)),
        imageUrl: form.imageUrl,
      });
      await refetch();
      setEditingId(null);
      toast.success("Product updated");
    } catch {
      toast.error("Failed to update product");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!actor) return;
    try {
      await actor.deleteProduct(id);
      await refetch();
      toast.success("Product deleted");
    } catch {
      toast.error("Failed to delete product");
    }
  }

  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center py-12"
        data-ocid="admin.products.loading_state"
      >
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-4 py-2">
      <Button
        variant="outline"
        className="w-full"
        data-ocid="admin.products.add_button"
        onClick={() => {
          setAddOpen(true);
          setEditingId(null);
        }}
      >
        <Plus className="mr-2 h-4 w-4" /> Add Product
      </Button>

      {addOpen && (
        <ProductForm
          onSubmit={handleAdd}
          onCancel={() => setAddOpen(false)}
          isLoading={saving}
        />
      )}

      {products.length === 0 && !addOpen && (
        <p
          className="text-sm text-muted-foreground text-center py-6"
          data-ocid="admin.products.empty_state"
        >
          No products yet. Add your first one!
        </p>
      )}

      <div className="space-y-2" data-ocid="admin.products.list">
        {products.map((product: Product & { id?: string }, idx: number) => {
          const id =
            (product as unknown as { id: string }).id ?? idx.toString();
          const priceInDollars = (Number(product.price) / 100).toFixed(2);
          const isEditing = editingId === id;

          return (
            <div
              key={`product-${product.name}-${idx}`}
              data-ocid={`admin.products.item.${idx + 1}`}
            >
              {isEditing ? (
                <ProductForm
                  initial={{
                    name: product.name,
                    description: product.description,
                    price: priceInDollars,
                    imageUrl: product.imageUrl,
                  }}
                  onSubmit={(form) => handleUpdate(id, form)}
                  onCancel={() => setEditingId(null)}
                  isLoading={saving}
                />
              ) : (
                <div className="flex items-center justify-between border border-border rounded-sm px-3 py-2.5 bg-card">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      ${priceInDollars}
                    </p>
                  </div>
                  <div className="flex gap-1 ml-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      data-ocid={`admin.products.edit_button.${idx + 1}`}
                      onClick={() => setEditingId(id)}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      data-ocid={`admin.products.delete_button.${idx + 1}`}
                      className="text-destructive hover:text-destructive"
                      onClick={() => handleDelete(id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CategoriesTab({
  categories,
  onSave,
}: {
  categories: CategoriesContent;
  onSave: (c: CategoriesContent) => void;
}) {
  const [labels, setLabels] = useState<[string, string, string]>(
    categories.labels,
  );

  function setLabel(i: number, val: string) {
    setLabels((prev) => {
      const next = [...prev] as [string, string, string];
      next[i] = val;
      return next;
    });
  }

  function handleSave() {
    onSave({ labels });
    toast.success("Categories saved");
  }

  const categoryNames = ["First", "Second", "Third"];

  return (
    <div className="space-y-4 py-2">
      {labels.map((label, i) => (
        <div key={categoryNames[i]} className="space-y-1.5">
          <Label>Category {i + 1} Label</Label>
          <Input
            data-ocid={`admin.categories.label.input.${i + 1}`}
            value={label}
            onChange={(e) => setLabel(i, e.target.value)}
          />
        </div>
      ))}
      <Button
        className="w-full"
        data-ocid="admin.categories.save_button"
        onClick={handleSave}
      >
        Save Categories
      </Button>
    </div>
  );
}

export default function AdminPanel({
  hero,
  categories,
  onHeroSave,
  onCategoriesSave,
}: {
  hero: HeroContent;
  categories: CategoriesContent;
  onHeroSave: (h: HeroContent) => void;
  onCategoriesSave: (c: CategoriesContent) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Edit Button */}
      <button
        type="button"
        data-ocid="admin.open_modal_button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-teal text-white text-xs tracking-[0.15em] uppercase font-semibold px-4 py-3 rounded-sm shadow-lg hover:bg-teal-dark transition-colors"
        aria-label="Edit Site"
      >
        <Settings className="h-4 w-4" />
        Edit Site
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-md p-0 flex flex-col"
          data-ocid="admin.sheet"
        >
          <SheetHeader className="px-6 pt-6 pb-4 border-b border-border">
            <SheetTitle className="font-serif text-xl">Edit Site</SheetTitle>
          </SheetHeader>

          <Tabs defaultValue="hero" className="flex-1 flex flex-col min-h-0">
            <TabsList
              className="mx-6 mt-4 mb-0 w-auto"
              data-ocid="admin.tabs.tab"
            >
              <TabsTrigger
                value="hero"
                data-ocid="admin.hero.tab"
                className="flex-1 text-xs tracking-widest uppercase"
              >
                Hero
              </TabsTrigger>
              <TabsTrigger
                value="products"
                data-ocid="admin.products.tab"
                className="flex-1 text-xs tracking-widest uppercase"
              >
                Products
              </TabsTrigger>
              <TabsTrigger
                value="categories"
                data-ocid="admin.categories.tab"
                className="flex-1 text-xs tracking-widest uppercase"
              >
                Categories
              </TabsTrigger>
            </TabsList>

            <ScrollArea className="flex-1">
              <TabsContent value="hero" className="px-6 mt-0">
                <HeroTab hero={hero} onSave={onHeroSave} />
              </TabsContent>
              <TabsContent value="products" className="px-6 mt-0">
                <ProductsTab />
              </TabsContent>
              <TabsContent value="categories" className="px-6 mt-0">
                <CategoriesTab
                  categories={categories}
                  onSave={onCategoriesSave}
                />
              </TabsContent>
            </ScrollArea>
          </Tabs>
        </SheetContent>
      </Sheet>
    </>
  );
}
