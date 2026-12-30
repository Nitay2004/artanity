import { io } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function getStoreCategories() {
  await io();
  return prisma.category.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getStoreProducts(categorySlug?: string) {
  await io();
  return prisma.product.findMany({
    where: {
      isActive: true,
      category: categorySlug
        ? { slug: categorySlug, isActive: true }
        : { isActive: true },
    },
    include: {
      category: {
        select: { name: true, slug: true },
      },
      options: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
        select: { id: true, kind: true, name: true },
      },
    },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "asc" }, { name: "asc" }],
  });
}

export type StoreProduct = Awaited<ReturnType<typeof getStoreProducts>>[number];
