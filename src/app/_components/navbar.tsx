"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "~/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "~/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet";
import { Separator } from "~/components/ui/separator";
import { Menu, Search, ShoppingBag, User } from "lucide-react";

const catalogItems = ["Mates", "Materas", "Termos", "Bombillones", "Accesorios"];

const navLinks = [
  { label: "Inicio", href: "/", active: true },
  { label: "Ofertas", href: "#" },
  { label: "Videos", href: "#" },
  { label: "Nosotros", href: "#" },
  { label: "Contacto", href: "#" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background shadow-sm">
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
          <span className="font-brand text-xl text-primary">Sol de Mate</span>
        </Link>

        {/* Desktop Nav */}
        <NavigationMenu className="hidden lg:flex" viewport={false}>
          <NavigationMenuList className="gap-0">
            {/* Inicio */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/"
                  className="relative px-4 py-2 text-sm font-semibold text-foreground after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-primary after:content-['']"
                >
                  Inicio
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Catálogo dropdown */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                Catálogo
              </NavigationMenuTrigger>
              <NavigationMenuContent className="min-w-48">
                {catalogItems.map((item) => (
                  <NavigationMenuLink key={item} asChild>
                    <Link
                      href="#"
                      className="block rounded-md px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {item}
                    </Link>
                  </NavigationMenuLink>
                ))}
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Other links */}
            {navLinks.slice(1).map((link) => (
              <NavigationMenuItem key={link.label}>
                <NavigationMenuLink asChild>
                  <Link
                    href={link.href}
                    className="px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Icons */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-foreground"
            aria-label="Buscar"
          >
            <Search className="size-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-foreground"
            aria-label="Mi cuenta"
          >
            <User className="size-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="relative text-muted-foreground hover:text-foreground"
            aria-label="Carrito"
          >
            <ShoppingBag className="size-5" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              0
            </span>
          </Button>

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="ml-1 text-foreground lg:hidden"
                aria-label="Menu"
              >
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2.5">
                  <Image
                    src="/lgo-sdm-sol.svg"
                    alt="Sol de Mate"
                    width={36}
                    height={36}
                    className="rounded-full"
                  />
                  <span className="font-brand text-lg text-primary">
                    Sol de Mate
                  </span>
                </SheetTitle>
              </SheetHeader>
              <Separator />
              <nav className="flex flex-col gap-1 px-4">
                {["Inicio", "Catálogo", "Ofertas", "Videos", "Nosotros", "Contacto"].map(
                  (item) => (
                    <SheetClose key={item} asChild>
                      <Link
                        href={item === "Inicio" ? "/" : "#"}
                        className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-secondary ${
                          item === "Inicio"
                            ? "font-semibold text-primary"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {item}
                      </Link>
                    </SheetClose>
                  )
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
