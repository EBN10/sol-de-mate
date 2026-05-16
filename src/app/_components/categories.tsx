import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "Mates", icon: "/categories/mates.png", accent: true },
  { name: "Materas", icon: "/categories/materas.png", accent: true },
  { name: "Termos", icon: "/categories/termos.png", accent: false },
  { name: "Bombillones", icon: "/categories/bombillones.png", accent: false },
  { name: "Accesorios", icon: "/categories/accesorios.png", accent: true },
];

export function Categories() {
  return (
    <section className="bg-sdm-bg-light py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href="#"
              className={`group flex flex-col items-center rounded-xl border-2 bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-md lg:p-8 ${
                cat.accent
                  ? "border-accent/20 hover:border-accent/50"
                  : "border-primary/20 hover:border-primary/50"
              }`}
            >
              <div className="relative mb-4 h-16 w-16 lg:h-20 lg:w-20">
                <Image
                  src={cat.icon}
                  alt={cat.name}
                  fill
                  className="object-contain"
                  sizes="80px"
                />
              </div>
              <h3 className="mb-1.5 text-sm font-bold text-sdm-text lg:text-base">
                {cat.name}
              </h3>
              <span
                className={`flex items-center gap-1 text-xs font-medium group-hover:underline ${
                  cat.accent ? "text-accent" : "text-primary"
                }`}
              >
                Ver más
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
