"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Separator } from "~/components/ui/separator";

const contactInfo = [
  {
    icon: Phone,
    text: "+54 9 11 1234 5678",
  },
  {
    icon: Mail,
    text: "Sdmsoldemate@gmail.com",
  },
  {
    icon: MapPin,
    text: "Santiago del Estero, Argentina",
  },
];

const navigationLinks = ["Catálogo", "Ofertas", "Videos", "Nosotros", "Contacto"];

const socialLinks = [
  {
    href: "#",
    label: "Instagram",
    gradient: "bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888]",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-sdm-footer text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <Image
                src="/lgo-sdm-sol.svg"
                alt="Sol de Mate"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="font-brand text-lg font-bold text-sdm-footer-accent">
                Sol de Mate
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Todo para el mate,
              <br />
              menos la yerba.
            </p>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-white">Contacto</h3>
            <ul className="space-y-3">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                return (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 text-sm text-gray-400"
                  >
                    <Icon className="size-4 shrink-0 text-sdm-footer-accent" />
                    {item.text}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-white">Navegación</h3>
            <ul className="space-y-2.5">
              {navigationLinks.map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Seguinos + Newsletter */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-white">Seguinos</h3>
            <div className="mb-6 flex gap-3">
              {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-white transition-opacity hover:opacity-80 ${social.gradient}`}
                    aria-label={social.label}
                  >
                    {social.svg}
                  </a>
                ))}
            </div>

            <p className="mb-3 text-sm font-semibold text-white">
              Recibí ofertas exclusivas y novedades
            </p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <Input
                type="email"
                placeholder="Tu email"
                className="h-auto rounded-l-lg rounded-r-none border-gray-600 bg-[#243044] px-4 py-2.5 text-sm text-white placeholder-gray-500 focus-visible:border-sdm-footer-accent focus-visible:ring-0"
              />
              <Button
                type="submit"
                className="rounded-l-none rounded-r-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-sdm-blue-dark"
              >
                Suscribirme
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <Separator className="bg-gray-700" />
      <div className="mx-auto max-w-7xl px-5 py-4 lg:px-8">
        <p className="text-center text-xs text-gray-500">
          © 2024 Sol de Mate. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
