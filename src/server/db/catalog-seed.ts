import { db } from "~/server/db";
import { categories, products } from "~/server/db/schema";

const demoCategories = [
  {
    slug: "mates",
    name: "Mates",
    description: "Calabaza, ceramica y piezas premium para el ritual diario.",
    accentColor: "#3B82F6",
  },
  {
    slug: "materas",
    name: "Materas",
    description: "Cuero y textiles nobles para llevar el equipo completo.",
    accentColor: "#8B5E3C",
  },
  {
    slug: "termos",
    name: "Termos",
    description: "Acero inoxidable y formatos pensados para acompanarte siempre.",
    accentColor: "#10B981",
  },
  {
    slug: "bombillas",
    name: "Bombillas",
    description: "Acero, alpaca y terminaciones para cada preferencia.",
    accentColor: "#F59E0B",
  },
  {
    slug: "sets",
    name: "Sets",
    description: "Combos listos para regalo o primeras compras materas.",
    accentColor: "#A855F7",
  },
];

const demoProducts = [
  {
    categorySlug: "mates",
    name: "Mate de Calabaza Premium",
    sku: "MAT-001",
    description:
      "Calabaza curada a mano con virola pulida y terminacion premium.",
    imageUrl: "/products/mate-imperial.png",
    priceInCents: 3500000,
    stock: 25,
    lowStockThreshold: 15,
    status: "active" as const,
    featured: true,
  },
  {
    categorySlug: "materas",
    name: "Matera de Cuero",
    sku: "MAT-002",
    description:
      "Matera de cuero con bolsillo frontal y correa regulable para uso diario.",
    imageUrl: "/products/matera-cuero.png",
    priceInCents: 1800000,
    stock: 15,
    lowStockThreshold: 18,
    status: "active" as const,
    featured: false,
  },
  {
    categorySlug: "termos",
    name: "Termo Acero Inoxidable 1L",
    sku: "TER-001",
    description:
      "Termo de doble capa con pico cebador y aislamiento termico extendido.",
    imageUrl: "/products/termo-acero.png",
    priceInCents: 4200000,
    stock: 30,
    lowStockThreshold: 12,
    status: "active" as const,
    featured: true,
  },
  {
    categorySlug: "bombillas",
    name: "Bombillon Acero Inoxidable",
    sku: "BOM-001",
    description:
      "Bombillon de acero con filtro desmontable y boquilla ancha.",
    imageUrl: "/products/bombillon-premium.png",
    priceInCents: 850000,
    stock: 50,
    lowStockThreshold: 20,
    status: "active" as const,
    featured: false,
  },
  {
    categorySlug: "sets",
    name: "Set Matero Premium",
    sku: "SET-001",
    description:
      "Set completo con mate, bombilla y matera para regalo o vidriera.",
    imageUrl: "/products/set-matero.png",
    priceInCents: 7500000,
    stock: 10,
    lowStockThreshold: 15,
    status: "active" as const,
    featured: true,
  },
];

const slugify = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export async function ensureCatalogSeeded() {
  const existingProduct = await db.query.products.findFirst({
    columns: { id: true },
  });

  if (existingProduct) {
    return;
  }

  const existingCategories = await db.query.categories.findMany({
    columns: { id: true, slug: true },
  });

  const categoryMap = new Map<number | string, number>();

  if (existingCategories.length === 0) {
    const insertedCategories = await db
      .insert(categories)
      .values(demoCategories)
      .returning({ id: categories.id, slug: categories.slug });

    for (const category of insertedCategories) {
      categoryMap.set(category.slug, category.id);
    }
  } else {
    for (const category of existingCategories) {
      categoryMap.set(category.slug, category.id);
    }
  }

  const values = demoProducts
    .map((product) => {
      const categoryId = categoryMap.get(product.categorySlug);

      if (!categoryId) {
        return null;
      }

      return {
        ...product,
        slug: slugify(product.name),
        categoryId,
      };
    })
    .filter((product): product is NonNullable<typeof product> => product !== null)
    .map(({ categorySlug: _categorySlug, ...product }) => product);

  if (values.length > 0) {
    await db.insert(products).values(values).onConflictDoNothing({
      target: products.sku,
    });
  }
}
