import type { Product, Category } from "@/types";

export const categories: Category[] = [
  {
    id: "donna",
    slug: "Donna",
    name: "Donna",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
    count: 6,
  },
  {
    id: "capispalla",
    slug: "Capispalla",
    name: "Capispalla",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80",
    count: 4,
  },
  {
    id: "accessori",
    slug: "Accessori",
    name: "Accessori",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    count: 3,
  },
];

export const products: Product[] = [
  {
    id: "1",
    slug: "blazer-strutturato-donna",
    name: "Blazer Strutturato",
    description:
      "Blazer a costruzione sartoriale in lana misto poliestere. Spalle strutturate, doppio bottone, fodera parziale. Adatto per styling formale e smart casual.",
    price: 89,
    originalPrice: 120,
    images: [
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    ],
    category: "Donna",
    tags: ["blazer", "formale", "lana"],
    inStock: true,
    rating: 4.8,
    reviewCount: 24,
    featured: true,
  },
  {
    id: "2",
    slug: "camicia-oversize-donna",
    name: "Camicia Oversize",
    description:
      "Camicia in popeline di cotone a taglio oversize. Collo classico, polsi con bottone, orlo arrotondato. Disponibile in bianco ottico e beige naturale.",
    price: 55,
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b3f09?w=800&q=80",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
    ],
    category: "Donna",
    tags: ["camicia", "cotone", "oversize"],
    inStock: true,
    rating: 4.6,
    reviewCount: 18,
    featured: true,
  },
  {
    id: "3",
    slug: "pantalone-palazzo",
    name: "Pantalone Palazzo",
    description:
      "Pantalone a gamba larga in crêpe leggero. Vita alta con elastico sul retro, piega anteriore. Caduta fluida, adatto a più stagioni.",
    price: 75,
    originalPrice: 95,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
    ],
    category: "Donna",
    tags: ["pantalone", "palazzo", "crepe"],
    inStock: true,
    rating: 4.5,
    reviewCount: 31,
  },
  {
    id: "4",
    slug: "abito-midi-lino",
    name: "Abito Midi Lino",
    description:
      "Abito midi in lino naturale al 100%. Scollo a V, maniche corte, cintura in tessuto coordinato. Leggero e traspirante per i mesi caldi.",
    price: 115,
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4b3f09?w=800&q=80",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80",
    ],
    category: "Donna",
    tags: ["abito", "lino", "estate"],
    inStock: true,
    rating: 4.9,
    reviewCount: 42,
    featured: true,
  },
  {
    id: "5",
    slug: "gonna-plisse",
    name: "Gonna Plissé",
    description:
      "Gonna midi plissettata in satin leggero. Elastico in vita, lunghezza al polpaccio. Movimento elegante ad ogni passo.",
    price: 69,
    originalPrice: 85,
    images: [
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    ],
    category: "Donna",
    tags: ["gonna", "satin", "plissé"],
    inStock: true,
    rating: 4.4,
    reviewCount: 15,
  },
  {
    id: "6",
    slug: "top-bustier",
    name: "Top Bustier",
    description:
      "Top bustier in raso con stecche interne leggere. Chiusura con zip sul retro. Si abbina a gonne, pantaloni e blazer.",
    price: 48,
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b3f09?w=800&q=80",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80",
    ],
    category: "Donna",
    tags: ["top", "raso", "bustier"],
    inStock: false,
    rating: 4.3,
    reviewCount: 9,
  },
  {
    id: "11",
    slug: "cappotto-misto-lana",
    name: "Cappotto Misto Lana",
    description:
      "Cappotto a doppio petto in tessuto misto lana. Collo con risvolto ampio, cintura in tessuto coordinato, fodera intera. Calore e struttura in un unico capo.",
    price: 195,
    originalPrice: 245,
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
    ],
    category: "Capispalla",
    tags: ["cappotto", "lana", "inverno"],
    inStock: true,
    rating: 4.9,
    reviewCount: 37,
    featured: true,
  },
  {
    id: "12",
    slug: "trench-classico",
    name: "Trench Classico",
    description:
      "Trench in gabardine di cotone idrorepellente. Doppio petto, cintura regolabile, spallacci e dettagli militari. Intramontabile e funzionale.",
    price: 165,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
    ],
    category: "Capispalla",
    tags: ["trench", "gabardine", "classico"],
    inStock: true,
    rating: 4.7,
    reviewCount: 29,
  },
  {
    id: "13",
    slug: "parka-tecnico",
    name: "Parka Tecnico",
    description:
      "Parka in nylon tecnico con imbottitura in piuma d'oca. Cappuccio rimovibile, tasche multiple con zip, polsini regolabili. Protezione massima con stile.",
    price: 220,
    originalPrice: 280,
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80",
    ],
    category: "Capispalla",
    tags: ["parka", "tecnico", "inverno"],
    inStock: false,
    rating: 4.6,
    reviewCount: 21,
  },
  {
    id: "14",
    slug: "giubbotto-denim",
    name: "Giubbotto Denim",
    description:
      "Giubbotto in denim 100% cotone, lavaggio stone-washed. Tasche sul petto con bottoni, vestibilità relaxed. Layering essenziale.",
    price: 88,
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
    ],
    category: "Capispalla",
    tags: ["giubbotto", "denim", "casual"],
    inStock: true,
    rating: 4.4,
    reviewCount: 16,
  },
  {
    id: "15",
    slug: "borsa-intrecciata",
    name: "Borsa Intrecciata",
    description:
      "Borsa a mano in pelle bovina con lavorazione intrecciata artigianale. Chiusura a bottone magnetico, fodera interna in alcantara, tracolla rimovibile.",
    price: 125,
    originalPrice: 150,
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4b3f09?w=800&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    ],
    category: "Accessori",
    tags: ["borsa", "pelle", "artigianale"],
    inStock: true,
    rating: 4.8,
    reviewCount: 33,
  },
  {
    id: "16",
    slug: "cintura-pelle",
    name: "Cintura in Pelle",
    description:
      "Cintura in pelle piena fiore con fibbia in ottone. Larghezza 3 cm, disponibile in nero e cuoio. Artigianalità italiana.",
    price: 45,
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b3f09?w=800&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4b3f09?w=800&q=80",
    ],
    category: "Accessori",
    tags: ["cintura", "pelle", "accessori"],
    inStock: true,
    rating: 4.5,
    reviewCount: 11,
  },
  {
    id: "17",
    slug: "foulard-seta",
    name: "Foulard in Seta",
    description:
      "Foulard in seta naturale twill, 90x90 cm. Stampa geometrica esclusiva, orlo arrotolato a mano. Versatile come collo, testa o borsa.",
    price: 78,
    originalPrice: 95,
    images: [
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4b3f09?w=800&q=80",
    ],
    category: "Accessori",
    tags: ["foulard", "seta", "accessori"],
    inStock: true,
    rating: 4.6,
    reviewCount: 8,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}
