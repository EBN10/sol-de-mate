import Image from "next/image";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Mate Imperial",
    price: "$28.900",
    currency: "ARS",
    image: "/products/mate-imperial.png",
    stockLabel: "Stock: 12",
    stockType: "normal" as const,
  },
  {
    id: 2,
    name: "Matera de cuero",
    price: "$34.900",
    currency: "ARS",
    image: "/products/matera-cuero.png",
    stockLabel: "Stock: 8",
    stockType: "normal" as const,
  },
  {
    id: 3,
    name: "Termo de acero",
    price: "$39.900",
    currency: "ARS",
    image: "/products/termo-acero.png",
    stockLabel: "Stock: 15",
    stockType: "normal" as const,
  },
  {
    id: 4,
    name: "Bombillón premium",
    price: "$9.900",
    currency: "ARS",
    image: "/products/bombillon-premium.png",
    stockLabel: "Stock: 20",
    stockType: "normal" as const,
  },
  {
    id: 5,
    name: "Set matero",
    price: "$64.900",
    currency: "ARS",
    image: "/products/set-matero.png",
    stockLabel: "Quedan 4",
    stockType: "low" as const,
  },
  {
    id: 6,
    name: "Mate de cerámica",
    price: "$24.900",
    currency: "ARS",
    image: "/products/mate-ceramica.png",
    stockLabel: "Stock: 10",
    stockType: "normal" as const,
  },
];

export function FeaturedProducts() {
  return (
    <section className="bg-white py-12 lg:py-16" id="catalogo">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="flex items-center gap-2.5 text-xl font-bold text-sdm-text lg:text-2xl">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="text-accent"
            >
              <path
                d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                fill="currentColor"
              />
            </svg>
            Productos destacados
          </h2>
          <Link
            href="#"
            className="hidden items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary-dark sm:flex"
          >
            Ver catálogo completo
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href="#"
              className="group rounded-xl border border-sdm-border bg-white p-3.5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative mb-3 aspect-square overflow-hidden rounded-lg bg-sdm-bg-light">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
              </div>

              {/* Info */}
              <h3 className="mb-1 truncate text-sm font-semibold text-sdm-text">
                {product.name}
              </h3>
              <div className="mb-2 flex items-baseline gap-1">
                <span className="text-base font-bold text-sdm-text">
                  {product.price}
                </span>
                <span className="text-xs text-sdm-text-light">
                  {product.currency}
                </span>
              </div>
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  product.stockType === "low"
                    ? "bg-accent-light text-accent"
                    : "bg-primary-light text-primary"
                }`}
              >
                {product.stockLabel}
              </span>
            </Link>
          ))}
        </div>

        {/* Mobile link */}
        <div className="mt-6 text-center sm:hidden">
          <Link href="#" className="inline-flex items-center gap-1 text-sm font-medium text-primary">
            Ver catálogo completo →
          </Link>
        </div>
      </div>
    </section>
  );
}
