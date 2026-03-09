import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeHero from "@/components/home/HomeHero";
import ValueProps from "@/components/home/ValueProps";
import CategoryBanner from "@/components/home/CategoryBanner";
import FeaturedProducts from "@/components/home/FeaturedProducts";

export const metadata: Metadata = {
  title: "MIWA — Collezioni Wholesale Moda",
  description:
    "MIWA è il brand wholesale di riferimento per boutique indipendenti e retailer di moda in Italia. Selezione curata, consegne in tutta Italia, supporto al buyer.",
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HomeHero />
        <ValueProps />
        <CategoryBanner />
        <FeaturedProducts />
      </main>
      <Footer />
    </>
  );
}
