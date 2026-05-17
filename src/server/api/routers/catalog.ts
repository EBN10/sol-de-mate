import { TRPCError } from "@trpc/server";
import {
  and,
  asc,
  count,
  desc,
  eq,
  ilike,
  ne,
  or,
  sql,
} from "drizzle-orm";
import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { db as database } from "~/server/db";
import { categories, products } from "~/server/db/schema";

void database;

const productStatusSchema = z.enum(["active", "draft", "archived"]);
const stockStatusSchema = z.enum([
  "all",
  "in-stock",
  "low-stock",
  "out-of-stock",
]);

const productFormSchema = z.object({
  id: z.number().int().positive().optional(),
  name: z.string().trim().min(3).max(180),
  sku: z.string().trim().min(3).max(64),
  description: z.string().trim().max(1000).optional().default(""),
  imageUrl: z.string().trim().max(500).optional().default(""),
  priceInCents: z.number().int().min(0),
  stock: z.number().int().min(0),
  lowStockThreshold: z.number().int().min(0).max(999),
  categoryId: z.number().int().positive(),
  status: productStatusSchema,
  featured: z.boolean().default(false),
});

const categoryFormSchema = z.object({
  id: z.number().int().positive().optional(),
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(500).optional().default(""),
  accentColor: z
    .string()
    .trim()
    .regex(/^#([A-Fa-f0-9]{6})$/, "Usa un color HEX valido"),
});

const slugify = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

async function createUniqueProductSlug(
  ctx: { db: typeof database },
  baseName: string,
  productId?: number,
) {
  const baseSlug = slugify(baseName);
  let candidate = baseSlug;
  let suffix = 2;

  while (true) {
    const existing = await ctx.db.query.products.findFirst({
      columns: { id: true },
      where: and(
        eq(products.slug, candidate),
        productId ? ne(products.id, productId) : undefined,
      ),
    });

    if (!existing) {
      return candidate;
    }

    candidate = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
}

async function createUniqueCategorySlug(
  ctx: { db: typeof database },
  baseName: string,
  categoryId?: number,
) {
  const baseSlug = slugify(baseName);
  let candidate = baseSlug;
  let suffix = 2;

  while (true) {
    const existing = await ctx.db.query.categories.findFirst({
      columns: { id: true },
      where: and(
        eq(categories.slug, candidate),
        categoryId ? ne(categories.id, categoryId) : undefined,
      ),
    });

    if (!existing) {
      return candidate;
    }

    candidate = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
}

export const catalogRouter = createTRPCRouter({
  getDashboardMetrics: publicProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db.query.products.findMany({
      columns: {
        id: true,
        priceInCents: true,
        stock: true,
        lowStockThreshold: true,
        featured: true,
        status: true,
      },
      orderBy: [asc(products.name)],
    });

    const inventoryValueInCents = rows.reduce(
      (total, product) => total + product.priceInCents * product.stock,
      0,
    );

    const activeProducts = rows.filter((product) => product.status === "active");
    const inStock = activeProducts.filter((product) => product.stock > 0).length;
    const lowStock = activeProducts.filter(
      (product) =>
        product.stock > 0 && product.stock <= product.lowStockThreshold,
    ).length;
    const featuredProducts = rows.filter((product) => product.featured).length;

    return {
      totalProducts: rows.length,
      inStock,
      lowStock,
      featuredProducts,
      inventoryValueInCents,
      stockCoverageRate:
        activeProducts.length === 0
          ? 0
          : Math.round((inStock / activeProducts.length) * 100),
    };
  }),

  listCategories: publicProcedure.query(async ({ ctx }) => {
    const [allCategories, productRows] = await Promise.all([
      ctx.db.query.categories.findMany({
        orderBy: [asc(categories.name)],
      }),
      ctx.db.query.products.findMany({
        columns: {
          categoryId: true,
          stock: true,
          lowStockThreshold: true,
          priceInCents: true,
        },
      }),
    ]);

    return allCategories.map((category) => {
      const items = productRows.filter((product) => product.categoryId === category.id);
      const lowStockCount = items.filter(
        (product) =>
          product.stock > 0 && product.stock <= product.lowStockThreshold,
      ).length;
      const inventoryValueInCents = items.reduce(
        (total, product) => total + product.stock * product.priceInCents,
        0,
      );

      return {
        ...category,
        productCount: items.length,
        lowStockCount,
        inventoryValueInCents,
      };
    });
  }),

  listProducts: publicProcedure
    .input(
      z.object({
        page: z.number().int().min(1).default(1),
        pageSize: z.number().int().min(1).max(25).default(5),
        search: z.string().trim().max(120).default(""),
        categoryId: z.number().int().positive().nullable().default(null),
        status: z.union([z.literal("all"), productStatusSchema]).default("all"),
        stockStatus: stockStatusSchema.default("all"),
      }),
    )
    .query(async ({ ctx, input }) => {
      const trimmedSearch = input.search.trim();
      const filters = [
        trimmedSearch.length > 0
          ? or(
              ilike(products.name, `%${trimmedSearch}%`),
              ilike(products.sku, `%${trimmedSearch}%`),
            )
          : undefined,
        input.categoryId ? eq(products.categoryId, input.categoryId) : undefined,
        input.status !== "all" ? eq(products.status, input.status) : undefined,
        input.stockStatus === "out-of-stock"
          ? eq(products.stock, 0)
          : undefined,
        input.stockStatus === "low-stock"
          ? sql`${products.stock} > 0 and ${products.stock} <= ${products.lowStockThreshold}`
          : undefined,
        input.stockStatus === "in-stock"
          ? sql`${products.stock} > ${products.lowStockThreshold}`
          : undefined,
      ];

      const whereClause = and(...filters);
      const offset = (input.page - 1) * input.pageSize;

      const [items, totalRows] = await Promise.all([
        ctx.db.query.products.findMany({
          with: {
            category: true,
          },
          where: whereClause,
          orderBy: [desc(products.updatedAt), asc(products.name)],
          limit: input.pageSize,
          offset,
        }),
        ctx.db.select({ count: count() }).from(products).where(whereClause),
      ]);

      return {
        items: items.map((item) => ({
          ...item,
          stockState:
            item.stock === 0
              ? "out-of-stock"
              : item.stock <= item.lowStockThreshold
                ? "low-stock"
                : "in-stock",
        })),
        total: totalRows[0]?.count ?? 0,
        page: input.page,
        pageSize: input.pageSize,
        pageCount: Math.max(
          1,
          Math.ceil((totalRows[0]?.count ?? 0) / input.pageSize),
        ),
      };
    }),

  listLowStockProducts: publicProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db.query.products.findMany({
      with: {
        category: true,
      },
      where: sql`${products.stock} > 0 and ${products.stock} <= ${products.lowStockThreshold}`,
      orderBy: [asc(products.stock), asc(products.name)],
      limit: 6,
    });

    return rows;
  }),

  getFeaturedProducts: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.query.products.findMany({
      with: {
        category: true,
      },
      where: eq(products.featured, true),
      orderBy: [desc(products.updatedAt)],
      limit: 4,
    });
  }),

  upsertProduct: publicProcedure
    .input(productFormSchema)
    .mutation(async ({ ctx, input }) => {
      const duplicateSku = await ctx.db.query.products.findFirst({
        columns: { id: true },
        where: and(
          eq(products.sku, input.sku),
          input.id ? ne(products.id, input.id) : undefined,
        ),
      });

      if (duplicateSku) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Ya existe un producto con ese SKU.",
        });
      }

      const category = await ctx.db.query.categories.findFirst({
        columns: { id: true },
        where: eq(categories.id, input.categoryId),
      });

      if (!category) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "La categoria seleccionada no existe.",
        });
      }

      const payload = {
        name: input.name,
        sku: input.sku.toUpperCase(),
        slug: await createUniqueProductSlug(ctx, input.name, input.id),
        description: input.description,
        imageUrl: input.imageUrl,
        priceInCents: input.priceInCents,
        stock: input.stock,
        lowStockThreshold: input.lowStockThreshold,
        categoryId: input.categoryId,
        status: input.status,
        featured: input.featured,
      };

      if (input.id) {
        await ctx.db
          .update(products)
          .set(payload)
          .where(eq(products.id, input.id));

        return { id: input.id, mode: "updated" as const };
      }

      const [created] = await ctx.db.insert(products).values(payload).returning({
        id: products.id,
      });

      return { id: created?.id ?? null, mode: "created" as const };
    }),

  duplicateProduct: publicProcedure
    .input(z.object({ id: z.number().int().positive() }))
    .mutation(async ({ ctx, input }) => {
      const source = await ctx.db.query.products.findFirst({
        where: eq(products.id, input.id),
      });

      if (!source) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "No encontramos el producto a duplicar.",
        });
      }

      const duplicatedName = `${source.name} copia`;
      const duplicatedSkuBase = `${source.sku}-COP`;
      let duplicatedSku = duplicatedSkuBase;
      let suffix = 2;

      while (
        await ctx.db.query.products.findFirst({
          columns: { id: true },
          where: eq(products.sku, duplicatedSku),
        })
      ) {
        duplicatedSku = `${duplicatedSkuBase}-${suffix}`;
        suffix += 1;
      }

      const [created] = await ctx.db
        .insert(products)
        .values({
          name: duplicatedName,
          sku: duplicatedSku,
          slug: await createUniqueProductSlug(ctx, duplicatedName),
          description: source.description,
          imageUrl: source.imageUrl,
          priceInCents: source.priceInCents,
          stock: source.stock,
          lowStockThreshold: source.lowStockThreshold,
          featured: false,
          status: "draft",
          categoryId: source.categoryId,
        })
        .returning({ id: products.id });

      return { id: created?.id ?? null };
    }),

  deleteProduct: publicProcedure
    .input(z.object({ id: z.number().int().positive() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(products).where(eq(products.id, input.id));
      return { success: true };
    }),

  upsertCategory: publicProcedure
    .input(categoryFormSchema)
    .mutation(async ({ ctx, input }) => {
      const duplicateName = await ctx.db.query.categories.findFirst({
        columns: { id: true },
        where: and(
          eq(categories.name, input.name),
          input.id ? ne(categories.id, input.id) : undefined,
        ),
      });

      if (duplicateName) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Ya existe una categoria con ese nombre.",
        });
      }

      const payload = {
        name: input.name,
        slug: await createUniqueCategorySlug(ctx, input.name, input.id),
        description: input.description,
        accentColor: input.accentColor,
      };

      if (input.id) {
        await ctx.db
          .update(categories)
          .set(payload)
          .where(eq(categories.id, input.id));

        return { id: input.id, mode: "updated" as const };
      }

      const [created] = await ctx.db
        .insert(categories)
        .values(payload)
        .returning({ id: categories.id });

      return { id: created?.id ?? null, mode: "created" as const };
    }),

  deleteCategory: publicProcedure
    .input(z.object({ id: z.number().int().positive() }))
    .mutation(async ({ ctx, input }) => {
      const linkedProduct = await ctx.db.query.products.findFirst({
        columns: { id: true },
        where: eq(products.categoryId, input.id),
      });

      if (linkedProduct) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message:
            "No podes eliminar una categoria con productos asociados. Reasignalos o borralos primero.",
        });
      }

      await ctx.db.delete(categories).where(eq(categories.id, input.id));
      return { success: true };
    }),
});
