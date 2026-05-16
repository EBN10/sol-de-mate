"use client";

import Image from "next/image";
import Link from "next/link";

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
              <span className="text-lg font-bold text-sdm-footer-accent font-brand">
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
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-sdm-footer-accent">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                +54 9 11 1234 5678
              </li>
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-sdm-footer-accent">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Sdmsoldemate@gmail.com
              </li>
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-sdm-footer-accent">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Santiago del Estero, Argentina
              </li>
            </ul>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-white">Navegación</h3>
            <ul className="space-y-2.5">
              {["Catálogo", "Ofertas", "Videos", "Nosotros", "Contacto"].map(
                (item) => (
                  <li key={item}>
                    <Link href="#" className="text-sm text-gray-400 transition-colors hover:text-white">
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Seguinos + Newsletter */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-white">Seguinos</h3>
            <div className="mb-6 flex gap-3">
              {/* Instagram */}
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white transition-opacity hover:opacity-80" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>

            <p className="mb-3 text-sm font-semibold text-white">
              Recibí ofertas exclusivas y novedades
            </p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Tu email"
                className="w-full rounded-l-lg border border-gray-600 bg-[#243044] px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-sdm-footer-accent"
              />
              <button
                type="submit"
                className="whitespace-nowrap rounded-r-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Suscribirme
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700">
        <div className="mx-auto max-w-7xl px-5 py-4 lg:px-8">
          <p className="text-center text-xs text-gray-500">
            © 2024 Sol de Mate. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
