import Link from "next/link";
import { Star } from "lucide-react";
import { Button } from "~/components/ui/button";
import { SectionHeader } from "~/components/section-header";
import { ProductCard } from "~/components/product-card";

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
    <section className="bg-background py-12 lg:py-16" id="catalogo">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <SectionHeader
          icon={<Star className="size-5 fill-accent text-accent" />}
          title="Productos destacados"
          action={{
            label: "Ver catálogo completo",
            href: "#",
          }}
        />

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              currency={product.currency}
              image={product.image}
              stockLabel={product.stockLabel}
              stockType={product.stockType}
              href="#"
            />
          ))}
        </div>

        {/* Mobile link */}
        <div className="mt-6 text-center sm:hidden">
          <Button variant="link" asChild className="text-sm font-medium">
            <Link href="#">Ver catálogo completo →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
