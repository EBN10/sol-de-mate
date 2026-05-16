import Image from "next/image";
import Link from "next/link";
import { Navbar } from "./_components/navbar";
import { HeroSection } from "./_components/hero";
import { FeaturedProducts } from "./_components/featured-products";
import { Categories } from "./_components/categories";
import { Gallery } from "./_components/gallery";
import { TrustBadges } from "./_components/trust-badges";
import { Footer } from "./_components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedProducts />
        <Categories />
        <Gallery />
        <TrustBadges />
      </main>
      <Footer />
    </>
  );
}
