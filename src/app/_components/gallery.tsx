import Image from "next/image";
import Link from "next/link";

const galleryItems = [
  { src: "/gallery/gallery-1.png", alt: "Mate al aire libre", hasPlay: false },
  { src: "/gallery/gallery-2.png", alt: "Mate con facturas", hasPlay: true },
  { src: "/gallery/gallery-3.png", alt: "Set matero completo", hasPlay: false },
  { src: "/gallery/gallery-4.png", alt: "Mate entre amigos", hasPlay: true },
  { src: "/gallery/gallery-5.png", alt: "Matera de cuero", hasPlay: false },
];

export function Gallery() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <h2 className="mb-8 flex items-center gap-2.5 text-xl font-bold text-sdm-text lg:text-2xl">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-primary">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <polygon points="10,8 16,12 10,16" fill="currentColor" />
          </svg>
          Mirá nuestros productos en acción
        </h2>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
              {item.hasPlay && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 shadow-md backdrop-blur-sm transition-transform group-hover:scale-110">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#2d3748">
                      <polygon points="8,5 19,12 8,19" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            href="#"
            className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-7 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Ver todos los videos e imágenes
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
