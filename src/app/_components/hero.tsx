import Image from "next/image";
import Link from "next/link";
import { Button } from "~/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-[420px] sm:h-[480px] lg:h-[520px]">
        <Image
          src="/fondo.png"
          alt="Sol de Mate - Productos materos"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
            <div className="flex max-w-lg flex-col gap-5">
              <h1 className="font-brand text-3xl font-bold leading-none text-white drop-shadow-lg sm:text-4xl lg:text-5xl">
                Todo para
                <br />
                tu ritual matero
              </h1>
              <p className="max-w-sm text-sm leading-relaxed text-white/90 drop-shadow sm:text-base">
                Mates, materas, termos y
                <br />
                accesorios de calidad para
                <br />
                disfrutar cada momento.
              </p>
              <div className="mt-2 flex gap-4">
                <Button
                  asChild
                  className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-colors hover:bg-sdm-blue-dark"
                >
                  <Link href="#catalogo">Ver catálogo</Link>
                </Button>
                <Button
                  asChild
                  className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-accent-foreground shadow-lg transition-colors hover:bg-sdm-orange-dark"
                >
                  <Link href="#ofertas">Ofertas</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
