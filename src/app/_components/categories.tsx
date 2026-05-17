import { CategoryCard } from "~/components/category-card";

const categories = [
  { name: "Mates", icon: "/categories/mates.png", accent: true },
  { name: "Materas", icon: "/categories/materas.png", accent: true },
  { name: "Termos", icon: "/categories/termos.png", accent: false },
  { name: "Bombillones", icon: "/categories/bombillones.png", accent: false },
  { name: "Accesorios", icon: "/categories/accesorios.png", accent: true },
];

export function Categories() {
  return (
    <section className="bg-secondary py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.name}
              name={cat.name}
              icon={cat.icon}
              accent={cat.accent}
              href="#"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
