"use server";

import { revalidatePath } from "next/cache";
import type { OptionKind } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import type { ActionMessage, ProductFormValues } from "@/lib/admin/types";
import {
  isSafeImageUrl,
  isValidHexColor,
  isValidSlug,
  parseIntValue,
  parseMaterials,
  parsePricePaise,
  slugify,
} from "@/lib/admin/validation";

class ProductInputError extends Error {}

type PreparedChoice = {
  label: string;
  priceDelta: number;
  swatchHex: string | null;
  sortOrder: number;
  isActive: boolean;
};

type PreparedOption = {
  name: string;
  kind: OptionKind;
  required: boolean;
  priceDelta: number;
  maxLength: number | null;
  sortOrder: number;
  isActive: boolean;
  choices: PreparedChoice[];
};

type PreparedTier = {
  minQuantity: number;
  unitPrice: number;
};

function getPrismaErrorCode(err: unknown): string | undefined {
  if (typeof err === "object" && err !== null && "code" in err) {
    const code = (err as { code?: unknown }).code;
    if (typeof code === "string") return code;
  }
  return undefined;
}

function getPrismaTarget(err: unknown): string {
  if (typeof err === "object" && err !== null && "meta" in err) {
    const meta = (err as { meta?: unknown }).meta;
    if (meta && typeof meta === "object" && "target" in meta) {
      const target = (meta as { target?: unknown }).target;
      if (Array.isArray(target)) return target.join(",");
      if (typeof target === "string") return target;
    }
  }
  return "";
}

function revalidateCataloguePaths() {
  revalidatePath("/", "page");
  revalidatePath("/admin", "layout");
  revalidatePath("/shop", "layout");
}

function prepareOptions(rawOptions: ProductFormValues["options"]): PreparedOption[] {
  if (!Array.isArray(rawOptions)) return [];
  if (rawOptions.length > 20) {
    throw new ProductInputError("A product can have at most 20 custom options.");
  }

  const seenOptionNames = new Set<string>();
  const prepared: PreparedOption[] = [];

  rawOptions.forEach((option, index) => {
    const name = option.name.trim();
    if (!name) {
      throw new ProductInputError(`Option #${index + 1}: option name is required (e.g. Colour, Monogram).`);
    }
    const key = name.toLowerCase();
    if (seenOptionNames.has(key)) {
      throw new ProductInputError(
        `Two options are both named "${name}". Give each option a unique name.`
      );
    }
    seenOptionNames.add(key);

    const kind: OptionKind = option.kind === "TEXT" ? "TEXT" : "CHOICE";

    if (kind === "CHOICE") {
      const rawChoices = Array.isArray(option.choices) ? option.choices : [];
      if (rawChoices.length === 0) {
        throw new ProductInputError(
          `Choice option "${name}" needs at least one choice (for example: Maroon, Tan).`
        );
      }
      if (rawChoices.length > 50) {
        throw new ProductInputError(`Option "${name}" has too many choices (max 50).`);
      }

      const seenLabels = new Set<string>();
      const choices: PreparedChoice[] = rawChoices.map((choice, choiceIndex) => {
        const label = choice.label.trim();
        if (!label) {
          throw new ProductInputError(
            `Option "${name}": choice #${choiceIndex + 1} label is empty. Fill it or remove the row.`
          );
        }
        const labelKey = label.toLowerCase();
        if (seenLabels.has(labelKey)) {
          throw new ProductInputError(
            `Option "${name}" has duplicate choice "${label}". Each choice label must be unique.`
          );
        }
        seenLabels.add(labelKey);

        const delta = parsePricePaise(choice.priceDelta, `"${label}" extra price`, {
          optional: true,
          allowZero: true,
        });
        if (delta.error || delta.paise === null) {
          throw new ProductInputError(`Option "${name}", choice "${label}": ${delta.error}`);
        }

        const swatchHex = choice.swatchHex.trim();
        if (swatchHex && !isValidHexColor(swatchHex)) {
          throw new ProductInputError(
            `Option "${name}", choice "${label}": colour code must look like #A65335 (or leave blank).`
          );
        }

        return {
          label,
          priceDelta: delta.paise,
          swatchHex: swatchHex || null,
          sortOrder: choiceIndex,
          isActive: true,
        };
      });

      prepared.push({
        name,
        kind,
        required: Boolean(option.required),
        priceDelta: 0,
        maxLength: null,
        sortOrder: index,
        isActive: true,
        choices,
      });
      return;
    }

    const priceDelta = parsePricePaise(option.priceDelta, `"${name}" text fee`, {
      optional: true,
      allowZero: true,
    });
    if (priceDelta.error || priceDelta.paise === null) {
      throw new ProductInputError(`Option "${name}": ${priceDelta.error}`);
    }

    const maxLength = parseIntValue(option.maxLength, `"${name}" character limit`, {
      min: 1,
      optional: true,
      fallback: null,
    });
    if (maxLength.error) {
      throw new ProductInputError(`Option "${name}": ${maxLength.error}`);
    }

    prepared.push({
      name,
      kind,
      required: Boolean(option.required),
      priceDelta: priceDelta.paise,
      maxLength: maxLength.value,
      sortOrder: index,
      isActive: true,
      choices: [],
    });
  });

  return prepared;
}

function prepareWholesaleTiers(rawTiers: ProductFormValues["wholesaleTiers"]): PreparedTier[] {
  if (!Array.isArray(rawTiers) || rawTiers.length === 0) return [];

  const seenMinQty = new Set<number>();
  return rawTiers.map((tier, index) => {
    const qty = parseIntValue(tier.minQuantity, `Wholesale tier #${index + 1} minimum quantity`, {
      min: 1,
    });
    if (qty.error || qty.value === null) {
      throw new ProductInputError(qty.error ?? "Invalid tier quantity.");
    }
    if (seenMinQty.has(qty.value)) {
      throw new ProductInputError(
        `Two wholesale tiers have the same minimum quantity (${qty.value}). Each tier needs a different minimum quantity.`
      );
    }
    seenMinQty.add(qty.value);

    const price = parsePricePaise(tier.unitPrice, `Tier price at ${qty.value} units`, {
      allowZero: false,
    });
    if (price.error || price.paise === null) {
      throw new ProductInputError(price.error ?? "Invalid tier unit price.");
    }

    return { minQuantity: qty.value, unitPrice: price.paise };
  });
}

export async function saveProduct(
  input: ProductFormValues
): Promise<ActionMessage & { productId?: string }> {
  await requireAdmin();

  const name = input.name.trim();
  if (!name) return { error: "Product name is required." };
  if (name.length > 180) return { error: "Product name must be 180 characters or fewer." };

  if (!input.categoryId) {
    return { error: "Please select a category for this product." };
  }
  const category = await prisma.category.findUnique({
    where: { id: input.categoryId },
    select: { id: true },
  });
  if (!category) {
    return { error: "Selected category does not exist. Please choose another category." };
  }

  const slug = slugify(input.slug || name);
  if (!isValidSlug(slug)) {
    return {
      error:
        "Slug is invalid. Use lowercase letters, numbers and hyphens only (e.g. tan-leather-tote).",
    };
  }

  const description = input.description.trim();
  if (!description) {
    return { error: "Full product description is required." };
  }

  const images = Array.isArray(input.images)
    ? Array.from(new Set(input.images.map((img) => img.trim()).filter(Boolean))).filter((img) =>
        isSafeImageUrl(img)
      )
    : [];
  if (images.length === 0) {
    return { error: "Upload at least one product photo before saving." };
  }
  if (images.length > 12) {
    return { error: "A product can have at most 12 photos." };
  }

  const basePrice = parsePricePaise(input.basePrice, "Selling price", { allowZero: false });
  if (basePrice.error || basePrice.paise === null) {
    return { error: basePrice.error ?? "Enter a valid selling price." };
  }

  const compareAt = parsePricePaise(input.compareAtPrice, "Compare-at (MRP) price", {
    optional: true,
    allowZero: false,
  });
  if (compareAt.error) return { error: compareAt.error };
  if (compareAt.paise !== null && compareAt.paise < basePrice.paise) {
    return {
      error:
        "Compare-at (MRP) price is lower than the selling price. Increase it or leave it blank.",
    };
  }

  const stock = parseIntValue(input.stock, "Stock quantity", { min: 0, optional: true, fallback: 0 });
  if (stock.error || stock.value === null) {
    return { error: stock.error ?? "Stock quantity must be 0 or more." };
  }

  const madeToOrder = Boolean(input.madeToOrder);
  const leadTime = parseIntValue(input.leadTimeDays, "Lead time (days)", {
    min: 1,
    optional: true,
    fallback: madeToOrder ? 7 : null,
  });
  if (leadTime.error) return { error: leadTime.error };

  const wholesaleMoq = parseIntValue(input.wholesaleMoq, "Wholesale minimum order quantity", {
    min: 1,
    optional: true,
    fallback: 1,
  });
  if (wholesaleMoq.error || wholesaleMoq.value === null) {
    return { error: wholesaleMoq.error ?? "Wholesale MOQ must be at least 1." };
  }

  let preparedOptions: PreparedOption[] = [];
  let preparedTiers: PreparedTier[] = [];
  try {
    preparedOptions = prepareOptions(input.options);
    preparedTiers = prepareWholesaleTiers(input.wholesaleTiers);
  } catch (err) {
    if (err instanceof ProductInputError) return { error: err.message };
    throw err;
  }

  const productScalars = {
    category: { connect: { id: input.categoryId } },
    name,
    slug,
    shortDescription: input.shortDescription.trim() || null,
    description,
    materials: parseMaterials(input.materialsText),
    dimensions: input.dimensions.trim() || null,
    careInstructions: input.careInstructions.trim() || null,
    images,
    basePrice: basePrice.paise,
    compareAtPrice: compareAt.paise,
    stock: stock.value,
    madeToOrder,
    leadTimeDays: leadTime.value,
    isCustomizable: Boolean(input.isCustomizable),
    isFeatured: Boolean(input.isFeatured),
    isActive: Boolean(input.isActive),
    wholesaleEnabled: Boolean(input.wholesaleEnabled),
    wholesaleMoq: wholesaleMoq.value,
  };

  let savedId = "";

  try {
    savedId = await prisma.$transaction(async (tx) => {
      let productId = input.id ?? "";

      if (productId) {
        const existing = await tx.product.findUnique({
          where: { id: productId },
          select: { id: true },
        });
        if (!existing) {
          throw new ProductInputError("This product no longer exists — it may have been deleted.");
        }
        await tx.product.update({ where: { id: productId }, data: productScalars });
      } else {
        const created = await tx.product.create({ data: productScalars, select: { id: true } });
        productId = created.id;
      }

      await tx.productOption.deleteMany({ where: { productId } });
      await tx.wholesaleTier.deleteMany({ where: { productId } });

      for (const option of preparedOptions) {
        await tx.productOption.create({
          data: {
            productId,
            name: option.name,
            kind: option.kind,
            required: option.required,
            priceDelta: option.priceDelta,
            maxLength: option.maxLength,
            sortOrder: option.sortOrder,
            isActive: option.isActive,
            choices: {
              create: option.choices.map((choice) => ({
                label: choice.label,
                priceDelta: choice.priceDelta,
                swatchHex: choice.swatchHex,
                sortOrder: choice.sortOrder,
                isActive: choice.isActive,
              })),
            },
          },
        });
      }

      if (preparedTiers.length > 0) {
        await tx.wholesaleTier.createMany({
          data: preparedTiers.map((tier) => ({
            productId,
            minQuantity: tier.minQuantity,
            unitPrice: tier.unitPrice,
          })),
        });
      }

      return productId;
    });
  } catch (err) {
    if (err instanceof ProductInputError) {
      return { error: err.message };
    }
    if (getPrismaErrorCode(err) === "P2002") {
      const target = getPrismaTarget(err);
      if (target.includes("slug")) {
        return { error: `Slug "${slug}" is already used by another product. Please change the slug.` };
      }
      if (target.includes("minQuantity")) {
        return { error: "Two wholesale tiers have the same minimum quantity." };
      }
      if (target.includes("name")) {
        return { error: "Two options or choices share the same name/label. Please make them unique." };
      }
      return { error: "A unique value conflict occurred. Please check slugs, option names and tier quantities." };
    }
    console.error("[admin/saveProduct]", err);
    return { error: "Could not save product. Please check the details and try again." };
  }

  revalidateCataloguePaths();
  return { productId: savedId };
}

export async function deleteProduct(id: string): Promise<ActionMessage> {
  await requireAdmin();
  if (!id) return { error: "Product id is missing." };

  try {
    const existing = await prisma.product.findUnique({ where: { id }, select: { id: true } });
    if (existing) {
      await prisma.product.delete({ where: { id } });
    }
  } catch (err) {
    console.error("[admin/deleteProduct]", err);
    return { error: "Could not delete product. Please try again." };
  }

  revalidateCataloguePaths();
  return {};
}

export async function setProductActive(id: string, isActive: boolean): Promise<ActionMessage> {
  await requireAdmin();
  if (!id) return { error: "Product id is missing." };

  try {
    await prisma.product.update({
      where: { id },
      data: { isActive: Boolean(isActive) },
    });
  } catch (err) {
    console.error("[admin/setProductActive]", err);
    return { error: "Could not update product status. Please try again." };
  }

  revalidateCataloguePaths();
  return {};
}
