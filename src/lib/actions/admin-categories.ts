"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import type { ActionMessage, CategoryFormValues } from "@/lib/admin/types";
import {
  isSafeImageUrl,
  isValidSlug,
  parseIntValue,
  slugify,
} from "@/lib/admin/validation";

function getPrismaErrorCode(err: unknown): string | undefined {
  if (typeof err === "object" && err !== null && "code" in err) {
    const code = (err as { code?: unknown }).code;
    if (typeof code === "string") return code;
  }
  return undefined;
}

function revalidateCataloguePaths() {
  revalidatePath("/", "page");
  revalidatePath("/admin", "layout");
  revalidatePath("/shop", "layout");
}

export async function saveCategory(input: CategoryFormValues): Promise<ActionMessage> {
  await requireAdmin();

  const name = input.name.trim();
  if (!name) return { error: "Category name is required." };
  if (name.length > 120) return { error: "Category name must be 120 characters or fewer." };

  const slug = slugify(input.slug || name);
  if (!isValidSlug(slug)) {
    return {
      error:
        "Slug is invalid. Use lowercase letters, numbers and hyphens only (e.g. custom-purses).",
    };
  }

  const description = input.description.trim() || null;
  const imageUrl = input.imageUrl.trim();

  if (imageUrl && !isSafeImageUrl(imageUrl)) {
    return { error: "Category image URL is invalid. Please upload an image again." };
  }

  const sortOrderResult = parseIntValue(input.sortOrder, "Sort order", {
    min: 0,
    optional: true,
    fallback: 0,
  });
  if (sortOrderResult.error || sortOrderResult.value === null) {
    return { error: sortOrderResult.error ?? "Sort order must be 0 or more." };
  }

  const existingSlug = await prisma.category.findUnique({
    where: { slug },
    select: { id: true },
  });
  if (existingSlug && existingSlug.id !== input.id) {
    return {
      error: `The slug "${slug}" is already used by another category. Please choose a different slug.`,
    };
  }

  try {
    const data = {
      name,
      slug,
      description,
      imageUrl: imageUrl || null,
      sortOrder: sortOrderResult.value,
      isActive: Boolean(input.isActive),
    };

    if (input.id) {
      const existing = await prisma.category.findUnique({
        where: { id: input.id },
        select: { id: true },
      });
      if (!existing) {
        return { error: "This category no longer exists — it may have been deleted." };
      }
      await prisma.category.update({ where: { id: input.id }, data });
    } else {
      await prisma.category.create({ data });
    }
  } catch (err) {
    if (getPrismaErrorCode(err) === "P2002") {
      return { error: `The slug "${slug}" is already taken. Please use another slug.` };
    }
    console.error("[admin/saveCategory]", err);
    return { error: "Could not save category. Please try again." };
  }

  revalidateCataloguePaths();
  return {};
}

export async function deleteCategory(id: string): Promise<ActionMessage> {
  await requireAdmin();

  if (!id) return { error: "Category id is missing." };

  try {
    const category = await prisma.category.findUnique({
      where: { id },
      select: { id: true, name: true, _count: { select: { products: true } } },
    });

    if (!category) {
      revalidateCataloguePaths();
      return {};
    }

    if (category._count.products > 0) {
      const count = category._count.products;
      return {
        error: `"${category.name}" has ${count} ${count === 1 ? "product" : "products"} in it. Move those products to another category (or delete them) first. To simply hide this category from the store, edit it and turn off Active.`,
      };
    }

    await prisma.category.delete({ where: { id } });
  } catch (err) {
    if (getPrismaErrorCode(err) === "P2003") {
      return {
        error:
          "This category still has products linked to it and cannot be deleted. Hide it by turning off Active instead.",
      };
    }
    console.error("[admin/deleteCategory]", err);
    return { error: "Could not delete category. Please try again." };
  }

  revalidateCataloguePaths();
  return {};
}
