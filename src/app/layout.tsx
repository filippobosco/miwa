import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import CartDrawer from "@/components/CartDrawer";

const essones = localFont({
  src: "../../public/fonts/EssonesDisplay.otf",
  variable: "--font-essones",
  weight: "400",
  display: "swap",
});

const commutters = localFont({
  src: [
    { path: "../../public/fonts/CommuttersSans-light.otf", weight: "300" },
    { path: "../../public/fonts/CommuttersSans-regular.otf", weight: "400" },
    { path: "../../public/fonts/CommuttersSans-bold.otf", weight: "700" },
  ],
  variable: "--font-commutters",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | MIWA",
    default: "MIWA — Collezioni Wholesale Moda",
  },
  description:
    "MIWA è il brand wholesale di riferimento per boutique indipendenti e retailer di moda in Italia. Scopri le nostre collezioni e richiedi l'accesso al catalogo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${essones.variable} ${commutters.variable}`}>
      <body className="font-sans antialiased">
        <CartProvider>
          <WishlistProvider>
            {children}
            <CartDrawer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
