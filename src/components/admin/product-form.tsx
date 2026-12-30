"use client";

import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { saveProduct } from "@/lib/actions/admin-products";
import type {
  CategoryOption,
  ProductFormValues,
  ProductOptionValues,
} from "@/lib/admin/types";
import { isValidHexColor, slugify } from "@/lib/admin/validation";

type ProductFormProps = {
  categories: CategoryOption[];
  initialValues?: ProductFormValues;
};

function emptyOption(kind: "CHOICE" | "TEXT"): ProductOptionValues {
  return {
    name: "",
    kind,
    required: false,
    priceDelta: "0",
    maxLength: kind === "TEXT" ? "20" : "",
    choices:
      kind === "CHOICE" ? [{ label: "", priceDelta: "0", swatchHex: "" }] : [],
  };
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-5 rounded-xl border border-border bg-[#fdfbf7] p-5 sm:p-6">
      <div className="border-b border-border pb-4">
        <h2 className="font-display text-2xl font-medium text-brown">{title}</h2>
        {description ? (
          <p className="mt-1 text-xs leading-5 text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export function ProductForm({ categories, initialValues }: ProductFormProps) {
  const router = useRouter();
  const isEdit = Boolean(initialValues?.id);

  const [values, setValues] = useState<ProductFormValues>(
    initialValues ?? {
      categoryId: categories[0]?.id ?? "",
      name: "",
      slug: "",
      shortDescription: "",
      description: "",
      materialsText: "",
      dimensions: "",
      careInstructions: "",
      images: [],
      basePrice: "",
      compareAtPrice: "",
      stock: "0",
      madeToOrder: false,
      leadTimeDays: "",
      isCustomizable: false,
      isFeatured: false,
      isActive: true,
      wholesaleEnabled: true,
      wholesaleMoq: "10",
      options: [],
      wholesaleTiers: [],
    }
  );

  const [slugTouched, setSlugTouched] = useState(Boolean(initialValues));
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const errorRef = useRef<HTMLDivElement>(null);

  function update<K extends keyof ProductFormValues>(
    key: K,
    value: ProductFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function addOption(kind: "CHOICE" | "TEXT") {
    setValues((prev) => ({
      ...prev,
      isCustomizable: true,
      options: [...prev.options, emptyOption(kind)],
    }));
  }

  function updateOption(index: number, patch: Partial<ProductOptionValues>) {
    setValues((prev) => ({
      ...prev,
      options: prev.options.map((opt, i) =>
        i === index ? { ...opt, ...patch } : opt
      ),
    }));
  }

  function removeOption(index: number) {
    setValues((prev) => ({
      ...prev,
      options: prev.options.filter((_, i) => i !== index),
    }));
  }

  function changeOptionKind(index: number, kind: "CHOICE" | "TEXT") {
    setValues((prev) => ({
      ...prev,
      options: prev.options.map((opt, i) => {
        if (i !== index) return opt;
        if (kind === "CHOICE") {
          return {
            ...opt,
            kind,
            choices:
              opt.choices.length > 0
                ? opt.choices
                : [{ label: "", priceDelta: "0", swatchHex: "" }],
          };
        }
        return {
          ...opt,
          kind,
          choices: [],
          maxLength: opt.maxLength || "20",
        };
      }),
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      try {
        const result = await saveProduct(values);
        if (result.error) {
          setError(result.error);
          requestAnimationFrame(() =>
            errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
          );
          return;
        }
        router.push(`/admin/products?saved=1`);
        router.refresh();
      } catch {
        setError(
          "Could not save product — your admin session may have expired. Please log in again at /admin/login."
        );
      }
    });
  }

  const nativeSelectClass =
    "h-9 w-full rounded-lg border border-input bg-[#fdfbf7] px-2.5 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-brown"
        >
          <ArrowLeft className="size-3.5" />
          Back to products
        </Link>
        <h1 className="mt-2 font-display text-3xl font-medium text-brown sm:text-4xl">
          {isEdit ? "Edit product" : "Add a product"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Prices are entered in ₹ rupees and saved accurately to the database.
        </p>
      </div>

      {error ? (
        <div
          ref={errorRef}
          className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      <Section title="Basics" description="Where the product sits in your store and how it is described.">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="product-category">
              Category <span className="text-accent">*</span>
            </Label>
            <select
              id="product-category"
              value={values.categoryId}
              onChange={(e) => update("categoryId", e.target.value)}
              className={nativeSelectClass}
              required
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="product-name">
              Product name <span className="text-accent">*</span>
            </Label>
            <Input
              id="product-name"
              value={values.name}
              onChange={(e) => {
                const name = e.target.value;
                setValues((prev) => ({
                  ...prev,
                  name,
                  slug: slugTouched ? prev.slug : slugify(name),
                }));
              }}
              placeholder="e.g. Handstitched Tan Leather Tote"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="product-slug">Slug (unique URL name)</Label>
          <Input
            id="product-slug"
            value={values.slug}
            onChange={(e) => {
              setSlugTouched(true);
              update("slug", e.target.value);
            }}
            placeholder="e.g. handstitched-tan-leather-tote"
          />
          <p className="text-xs text-muted-foreground">
            Auto-filled from the name. Lowercase letters, numbers and hyphens only. Must be unique across all products.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="product-short-desc">Short description (optional)</Label>
          <Input
            id="product-short-desc"
            value={values.shortDescription}
            onChange={(e) => update("shortDescription", e.target.value)}
            placeholder="One line shown on the product card, e.g. Full-grain leather with brass fittings"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="product-desc">
            Full description <span className="text-accent">*</span>
          </Label>
          <Textarea
            id="product-desc"
            rows={4}
            value={values.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Describe the craft, stitching, lining, compartments and finish..."
            required
          />
        </div>

        <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-3">
          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={values.isActive}
              onChange={(e) => update("isActive", e.target.checked)}
              className="mt-0.5 size-4 accent-[#2e221a]"
            />
            <span>
              <span className="block text-sm font-medium text-brown">Active in store</span>
              <span className="block text-xs text-muted-foreground">
                Visible on /shop. Turn off to keep it as a draft.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={values.isFeatured}
              onChange={(e) => update("isFeatured", e.target.checked)}
              className="mt-0.5 size-4 accent-[#2e221a]"
            />
            <span>
              <span className="block text-sm font-medium text-brown">Featured</span>
              <span className="block text-xs text-muted-foreground">
                Shown near the top of store listings.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={values.isCustomizable}
              onChange={(e) => update("isCustomizable", e.target.checked)}
              className="mt-0.5 size-4 accent-[#2e221a]"
            />
            <span>
              <span className="block text-sm font-medium text-brown">Customisable</span>
              <span className="block text-xs text-muted-foreground">
                Shows the &quot;Customisable&quot; badge when options exist.
              </span>
            </span>
          </label>
        </div>
      </Section>

      <Section
        title="Product photos"
        description="Upload real photos from your device. The first photo is the cover on store cards."
      >
        <ImageUploadField
          images={values.images}
          onChange={(next) => update("images", next)}
          maxCount={10}
        />
      </Section>

      <Section
        title="Pricing and stock"
        description="Selling price is your base retail price. Custom options below can add extra charges on top."
      >
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="product-price">
              Selling price (₹) <span className="text-accent">*</span>
            </Label>
            <Input
              id="product-price"
              inputMode="decimal"
              placeholder="2850"
              value={values.basePrice}
              onChange={(e) => update("basePrice", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="product-compare">Compare-at / MRP price (₹, optional)</Label>
            <Input
              id="product-compare"
              inputMode="decimal"
              placeholder="3400"
              value={values.compareAtPrice}
              onChange={(e) => update("compareAtPrice", e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Shows struck-through beside the selling price if higher.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="product-stock">Stock quantity</Label>
            <Input
              id="product-stock"
              type="number"
              min={0}
              step={1}
              value={values.stock}
              onChange={(e) => update("stock", e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Set 0 to show &quot;Sold out&quot; (unless made to order).
            </p>
          </div>
        </div>

        <div className="grid gap-5 border-t border-border pt-4 sm:grid-cols-2">
          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={values.madeToOrder}
              onChange={(e) => update("madeToOrder", e.target.checked)}
              className="mt-0.5 size-4 accent-[#2e221a]"
            />
            <span>
              <span className="block text-sm font-medium text-brown">Made to order</span>
              <span className="block text-xs text-muted-foreground">
                Made fresh after the order is placed — stock count won&apos;t mark it sold out.
              </span>
            </span>
          </label>

          <div className="space-y-2">
            <Label htmlFor="product-lead">Lead time in days (optional)</Label>
            <Input
              id="product-lead"
              type="number"
              min={1}
              step={1}
              placeholder="7"
              value={values.leadTimeDays}
              onChange={(e) => update("leadTimeDays", e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Days needed to make/dispatch. Defaults to 7 for made-to-order items if left blank.
            </p>
          </div>
        </div>
      </Section>

      <Section
        title="Craft details"
        description="Shown on the product detail page later. All of these are optional."
      >
        <div className="space-y-2">
          <Label htmlFor="product-materials">Materials (one per line, or comma separated)</Label>
          <Textarea
            id="product-materials"
            rows={3}
            value={values.materialsText}
            onChange={(e) => update("materialsText", e.target.value)}
            placeholder={"Full-grain leather\nBrass zip\nCotton twill lining"}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="product-dimensions">Dimensions</Label>
            <Input
              id="product-dimensions"
              value={values.dimensions}
              onChange={(e) => update("dimensions", e.target.value)}
              placeholder="e.g. 28 cm × 20 cm × 9 cm"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="product-care">Care instructions</Label>
            <Textarea
              id="product-care"
              rows={2}
              value={values.careInstructions}
              onChange={(e) => update("careInstructions", e.target.value)}
              placeholder="e.g. Wipe with a dry soft cloth; condition leather monthly"
            />
          </div>
        </div>
      </Section>

      <Section
        title="Custom options"
        description="Add personalisation choices like Colour/Finish (customer picks one) or Monogram/Text (customer types text). Extra price in ₹ adds to the base price."
      >
        {values.options.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border bg-[#f7f4ee] p-4 text-xs text-muted-foreground">
            No custom options added. Leave empty for a ready-made product, or add options below.
          </p>
        ) : (
          <div className="space-y-4">
            {values.options.map((option, optionIndex) => (
              <div
                key={optionIndex}
                className="space-y-4 rounded-lg border border-border bg-[#f7f4ee] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="grid flex-1 gap-3 sm:grid-cols-[1fr_220px]">
                    <div className="space-y-1.5">
                      <Label>Option name</Label>
                      <Input
                        value={option.name}
                        onChange={(e) =>
                          updateOption(optionIndex, { name: e.target.value })
                        }
                        placeholder={
                          option.kind === "CHOICE"
                            ? "e.g. Colour, Finish, Size"
                            : "e.g. Monogram initials, Name on tag"
                        }
                        className="bg-[#fdfbf7]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label>Option type</Label>
                      <select
                        value={option.kind}
                        onChange={(e) =>
                          changeOptionKind(
                            optionIndex,
                            e.target.value === "TEXT" ? "TEXT" : "CHOICE"
                          )
                        }
                        className={`${nativeSelectClass} bg-[#fdfbf7]`}
                      >
                        <option value="CHOICE">Choice — customer picks from list</option>
                        <option value="TEXT">Text — customer types custom text</option>
                      </select>
                    </div>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => removeOption(optionIndex)}
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                    Remove
                  </Button>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-brown">
                  <input
                    type="checkbox"
                    checked={option.required}
                    onChange={(e) =>
                      updateOption(optionIndex, { required: e.target.checked })
                    }
                    className="size-3.5 accent-[#2e221a]"
                  />
                  Customer must choose / fill this option before adding to cart
                </label>

                {option.kind === "CHOICE" ? (
                  <div className="space-y-3 border-t border-border pt-3">
                    <div className="hidden grid-cols-[1fr_130px_150px_36px] gap-2 text-xs text-muted-foreground sm:grid">
                      <span>Choice label</span>
                      <span>Extra price (₹)</span>
                      <span>Swatch (optional)</span>
                      <span />
                    </div>

                    {option.choices.map((choice, choiceIndex) => {
                      const hasHex = isValidHexColor(choice.swatchHex);
                      const colorValue = hasHex ? choice.swatchHex : "#A65335";
                      return (
                        <div
                          key={choiceIndex}
                          className="grid gap-2 sm:grid-cols-[1fr_130px_150px_36px] sm:items-center"
                        >
                          <Input
                            value={choice.label}
                            onChange={(e) => {
                              const label = e.target.value;
                              updateOption(optionIndex, {
                                choices: option.choices.map((c, ci) =>
                                  ci === choiceIndex ? { ...c, label } : c
                                ),
                              });
                            }}
                            placeholder="e.g. Tan"
                            className="bg-[#fdfbf7]"
                          />
                          <Input
                            inputMode="decimal"
                            value={choice.priceDelta}
                            onChange={(e) => {
                              const priceDelta = e.target.value;
                              updateOption(optionIndex, {
                                choices: option.choices.map((c, ci) =>
                                  ci === choiceIndex ? { ...c, priceDelta } : c
                                ),
                              });
                            }}
                            placeholder="0"
                            className="bg-[#fdfbf7]"
                          />
                          <div className="flex items-center gap-2 rounded-lg border border-input bg-[#fdfbf7] px-2 py-1">
                            <input
                              type="color"
                              value={colorValue}
                              onChange={(e) => {
                                const swatchHex = e.target.value;
                                updateOption(optionIndex, {
                                  choices: option.choices.map((c, ci) =>
                                    ci === choiceIndex ? { ...c, swatchHex } : c
                                  ),
                                });
                              }}
                              aria-label="Choice colour swatch"
                              className="size-6 cursor-pointer rounded border-0 bg-transparent p-0"
                            />
                            <span className="flex-1 font-mono text-[11px] text-muted-foreground">
                              {hasHex ? choice.swatchHex : "No swatch"}
                            </span>
                            {hasHex ? (
                              <button
                                type="button"
                                onClick={() =>
                                  updateOption(optionIndex, {
                                    choices: option.choices.map((c, ci) =>
                                      ci === choiceIndex ? { ...c, swatchHex: "" } : c
                                    ),
                                  })
                                }
                                className="text-xs text-muted-foreground hover:text-destructive"
                                aria-label="Clear colour swatch"
                              >
                                ×
                              </button>
                            ) : null}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              updateOption(optionIndex, {
                                choices: option.choices.filter(
                                  (_, ci) => ci !== choiceIndex
                                ),
                              })
                            }
                            aria-label="Remove choice"
                            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      );
                    })}

                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        updateOption(optionIndex, {
                          choices: [
                            ...option.choices,
                            { label: "", priceDelta: "0", swatchHex: "" },
                          ],
                        })
                      }
                      className="bg-[#fdfbf7]"
                    >
                      <Plus className="size-3.5" />
                      Add choice
                    </Button>
                  </div>
                ) : (
                  <div className="grid gap-4 border-t border-border pt-3 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label>Extra charge for typing text (₹, 0 if free)</Label>
                      <Input
                        inputMode="decimal"
                        value={option.priceDelta}
                        onChange={(e) =>
                          updateOption(optionIndex, { priceDelta: e.target.value })
                        }
                        placeholder="150"
                        className="bg-[#fdfbf7]"
                      />
                      <p className="text-xs text-muted-foreground">
                        Added once to the item price (e.g. ₹150 monogramming fee).
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <Label>Maximum characters allowed</Label>
                      <Input
                        type="number"
                        min={1}
                        step={1}
                        value={option.maxLength}
                        onChange={(e) =>
                          updateOption(optionIndex, { maxLength: e.target.value })
                        }
                        placeholder="20"
                        className="bg-[#fdfbf7]"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2.5 pt-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => addOption("CHOICE")}
            className="border-brown/30 bg-transparent text-brown hover:bg-brown-tint/40"
          >
            <Plus className="size-3.5" />
            Add choice option (colour / size / finish)
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => addOption("TEXT")}
            className="border-brown/30 bg-transparent text-brown hover:bg-brown-tint/40"
          >
            <Plus className="size-3.5" />
            Add text option (monogram / initials)
          </Button>
        </div>
      </Section>

      <Section
        title="Wholesale pricing"
        description="Optional volume discounts for wholesale buyers. MOQ is the minimum quantity a wholesale buyer must order."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={values.wholesaleEnabled}
              onChange={(e) => update("wholesaleEnabled", e.target.checked)}
              className="mt-0.5 size-4 accent-[#2e221a]"
            />
            <span>
              <span className="block text-sm font-medium text-brown">
                Available for wholesale
              </span>
              <span className="block text-xs text-muted-foreground">
                Allow approved wholesale buyers to order this product in bulk.
              </span>
            </span>
          </label>

          <div className="space-y-2">
            <Label htmlFor="wholesale-moq">Wholesale minimum order quantity (MOQ)</Label>
            <Input
              id="wholesale-moq"
              type="number"
              min={1}
              step={1}
              value={values.wholesaleMoq}
              onChange={(e) => update("wholesaleMoq", e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-3 border-t border-border pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-brown">Volume discount tiers (optional)</p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() =>
                update("wholesaleTiers", [
                  ...values.wholesaleTiers,
                  { minQuantity: "", unitPrice: "" },
                ])
              }
              className="bg-transparent"
            >
              <Plus className="size-3.5" />
              Add tier
            </Button>
          </div>

          {values.wholesaleTiers.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              Example: minimum quantity 10 → ₹1,800 per unit; minimum quantity 25 → ₹1,550 per unit.
              Without tiers, wholesale buyers pay the base price.
            </p>
          ) : (
            <div className="space-y-2.5">
              {values.wholesaleTiers.map((tier, tierIndex) => (
                <div
                  key={tierIndex}
                  className="grid items-end gap-3 rounded-lg border border-border bg-[#f7f4ee] p-3 sm:grid-cols-[1fr_1fr_auto]"
                >
                  <div className="space-y-1">
                    <Label className="text-xs">Minimum quantity</Label>
                    <Input
                      type="number"
                      min={1}
                      step={1}
                      value={tier.minQuantity}
                      onChange={(e) =>
                        update(
                          "wholesaleTiers",
                          values.wholesaleTiers.map((t, i) =>
                            i === tierIndex ? { ...t, minQuantity: e.target.value } : t
                          )
                        )
                      }
                      placeholder="10"
                      className="bg-[#fdfbf7]"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Unit price per piece (₹)</Label>
                    <Input
                      inputMode="decimal"
                      value={tier.unitPrice}
                      onChange={(e) =>
                        update(
                          "wholesaleTiers",
                          values.wholesaleTiers.map((t, i) =>
                            i === tierIndex ? { ...t, unitPrice: e.target.value } : t
                          )
                        )
                      }
                      placeholder="1800"
                      className="bg-[#fdfbf7]"
                    />
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      update(
                        "wholesaleTiers",
                        values.wholesaleTiers.filter((_, i) => i !== tierIndex)
                      )
                    }
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </Section>

      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-[#fdfbf7] p-4">
        <Button
          type="submit"
          disabled={isPending}
          className="bg-brown px-6 text-[#f7f4ee] hover:bg-brown/90"
        >
          {isPending ? "Saving product..." : isEdit ? "Save changes" : "Save product"}
        </Button>
        <Button asChild type="button" variant="outline" className="bg-transparent">
          <Link href="/admin/products">Cancel</Link>
        </Button>
        <p className="text-xs text-muted-foreground">
          Saved directly to Neon DB and immediately shown on /shop if Active.
        </p>
      </div>
    </form>
  );
}
