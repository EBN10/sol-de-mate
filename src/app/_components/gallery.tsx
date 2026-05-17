import Link from "next/link";
import { PlayCircle, ArrowRight } from "lucide-react";
import { Button } from "~/components/ui/button";
import { SectionHeader } from "~/components/section-header";
import { GalleryItem } from "~/components/gallery-item";

const galleryItems = [
  { src: "/gallery/gallery-1.png", alt: "Mate al aire libre", hasPlay: false },
  { src: "/gallery/gallery-2.png", alt: "Mate con facturas", hasPlay: true },
  { src: "/gallery/gallery-3.png", alt: "Set matero completo", hasPlay: false },
  { src: "/gallery/gallery-4.png", alt: "Mate entre amigos", hasPlay: true },
  { src: "/gallery/gallery-5.png", alt: "Matera de cuero", hasPlay: false },
];

export function Gallery() {
  return (
    <section className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <SectionHeader
          icon={<PlayCircle className="size-5.5 text-primary" />}
          title="Mirá nuestros productos en acción"
        />

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {galleryItems.map((item, i) => (
            <GalleryItem
              key={i}
              src={item.src}
              alt={item.alt}
              hasPlay={item.hasPlay}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Button
            variant="outline"
            asChild
            className="rounded-full border-2 border-primary px-7 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <Link href="#">
              Ver todos los videos e imágenes
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
