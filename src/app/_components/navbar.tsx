"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export function Navbar() {
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sdm-border bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/lgo-sdm-sol.svg"
            alt="Sol de Mate"
            width={44}
            height={44}
            className="rounded-full"
          />
          <span className="font-brand text-xl text-primary">
            Sol de Mate
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className="relative px-4 py-2 text-sm font-semibold text-sdm-text after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-primary after:content-['']"
          >
            Inicio
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setCatalogOpen(true)}
            onMouseLeave={() => setCatalogOpen(false)}
          >
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-sdm-text-light transition-colors hover:text-sdm-text">
              Catálogo
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                className={`transition-transform ${catalogOpen ? "rotate-180" : ""}`}
              >
                <path
                  d="M3 4.5L6 7.5L9 4.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {catalogOpen && (
              <div className="absolute left-0 top-full w-48 rounded-lg border border-sdm-border bg-white py-2 shadow-lg">
                {["Mates", "Materas", "Termos", "Bombillones", "Accesorios"].map(
                  (item) => (
                    <Link
                      key={item}
                      href="#"
                      className="block px-4 py-2 text-sm text-sdm-text-light hover:bg-sdm-bg-light hover:text-sdm-text"
                    >
                      {item}
                    </Link>
                  )
                )}
              </div>
            )}
          </div>
          {["Ofertas", "Videos", "Nosotros", "Contacto"].map((item) => (
            <Link
              key={item}
              href="#"
              className="px-4 py-2 text-sm font-medium text-sdm-text-light transition-colors hover:text-sdm-text"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-5">
          {/* Search */}
          <button
            className="text-sdm-text-light transition-colors hover:text-sdm-text"
            aria-label="Buscar"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          {/* User */}
          <button
            className="text-sdm-text-light transition-colors hover:text-sdm-text"
            aria-label="Mi cuenta"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>

          {/* Cart */}
          <button
            className="relative text-sdm-text-light transition-colors hover:text-sdm-text"
            aria-label="Carrito"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
              0
            </span>
          </button>

          {/* Mobile menu button */}
          <button
            className="ml-1 text-sdm-text lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="border-t border-sdm-border bg-white px-5 pb-4 lg:hidden">
          {["Inicio", "Catálogo", "Ofertas", "Videos", "Nosotros", "Contacto"].map(
            (item, i) => (
              <Link
                key={item}
                href={item === "Inicio" ? "/" : "#"}
                className={`block border-b border-sdm-border py-3 text-sm font-medium ${
                  item === "Inicio"
                    ? "font-semibold text-primary"
                    : "text-sdm-text-light"
                } ${i === 5 ? "border-b-0" : ""}`}
              >
                {item}
              </Link>
            )
          )}
        </nav>
      )}
    </header>
  );
}
