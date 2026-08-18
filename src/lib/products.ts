import type { Category, Product } from "./types";

export const categories: Category[] = [
  {
    slug: "dry-fruits-nuts",
    name: "Dry Fruits & Nuts",
    tagline: "Hand-picked from the orchards",
    description:
      "Almonds, walnuts, apricots, figs and berries — grown, dried and packed in the valley, nothing added.",
  },
  {
    slug: "spices",
    name: "Spices",
    tagline: "More colour than fire",
    description:
      "Kashmiri chillies and mountain garlic, sun-dried and stone-milled the way it's always been done.",
  },
  {
    slug: "teas",
    name: "Teas",
    tagline: "Brewed in a samovar",
    description:
      "Kehwa — green tea leaves blended with saffron, almond, cardamom and rose.",
  },
  {
    slug: "honey",
    name: "Honey",
    tagline: "Raw and unfiltered",
    description:
      "Slow-drawn from hives among the pine forest and the acacia blossom, unheated so nothing is lost.",
  },
  {
    slug: "saffron-wellness",
    name: "Saffron & Wellness",
    tagline: "The valley's quiet remedies",
    description:
      "Saffron, sea buckthorn and basil seeds — small harvests, gathered by hand.",
  },
];

export const products: Product[] = [
  {
    slug: "almonds",
    name: "Almonds",
    category: "dry-fruits-nuts",
    price: 850,
    weight: "500 g",
    eyebrow: "Mamra · 100% Kashmir",
    tagline: "Dense & oil-rich · 100% Kashmir",
    description:
      "The prized mamra almond — smaller and denser than the flat commercial kind, with a deep sweetness and none of the bitterness. Cracked from the orchard, never bleached.",
    icon: "almond",
    photo: "/images/photos/almonds.jpg",
    featured: true,
  },
  {
    slug: "walnuts",
    name: "Walnuts",
    category: "dry-fruits-nuts",
    price: 780,
    weight: "500 g",
    eyebrow: "Kagzi · High Slopes",
    tagline: "Paper-shell · High slopes",
    description:
      "Kagzi walnuts from the high slopes, with shells thin enough to crack in the hand and pale, oil-rich kernels inside. Buttery and fresh, never bleached.",
    icon: "walnut",
    photo: "/images/photos/walnuts.jpg",
    featured: true,
  },
  {
    slug: "dried-apricots",
    name: "Dried Apricots",
    category: "dry-fruits-nuts",
    price: 449,
    weight: "250 g",
    eyebrow: "Mountain-Sun Dried",
    tagline: "Sun-dried whole · 100% Kashmir",
    description:
      "Small, honey-sweet apricots left to dry whole on the branch and rooftop. The stone cracks to a sweet almond-like kernel inside — nothing wasted.",
    icon: "apricot",
    photo: "/images/photos/dried-apricots.jpg",
  },
  {
    slug: "dried-figs",
    name: "Dried Figs",
    category: "dry-fruits-nuts",
    price: 750,
    weight: "500 g",
    eyebrow: "Anjeer · Valley Grown",
    tagline: "Whole & soft · Valley grown",
    description:
      "Small valley figs threaded on cord and cured in the sun until dense and jammy. Seedy, caramel-sweet and soft, they are soaked overnight or eaten straight.",
    icon: "fig",
    photo: "/images/photos/dried-figs.jpg",
  },
  {
    slug: "dried-blueberries",
    name: "Dried Blueberries",
    category: "dry-fruits-nuts",
    price: 690,
    weight: "500 g",
    eyebrow: "From the Meadows",
    tagline: "Deep indigo · Sun-dried whole",
    description:
      "Deep indigo berries dried slowly to concentrate their wild sweetness. Tart, chewy and full of colour, scattered over porridge or eaten by the spoonful.",
    icon: "berry",
    photo: "/images/photos/dried-blueberries.jpg",
  },
  {
    slug: "dried-black-berries",
    name: "Dried Black Berries",
    category: "dry-fruits-nuts",
    price: 850,
    weight: "500 g",
    eyebrow: "Wild & Shade-Dried",
    tagline: "Inky black · Dried whole",
    description:
      "Wild black berries gathered from the hedgerows and shade-dried whole so they keep their inky depth. Dense, faintly winey and rich — the darkest fruit in the harvest.",
    icon: "berry",
    photo: "/images/photos/dried-black-berries.jpg",
  },
  {
    slug: "dried-cranberries",
    name: "Dried Cranberries",
    category: "dry-fruits-nuts",
    price: 499,
    weight: "150 g",
    eyebrow: "Dried Whole",
    tagline: "Deep & tart · Shade-dried whole",
    description:
      "Ruby-red cranberries dried to a glossy chew, sharp and bright against sweeter fruit. A handful lifts a pilaf, a salad or a winter bake.",
    icon: "berry",
    photo: "/images/photos/dried-cranberries.jpg",
  },
  {
    slug: "red-chilli-powder",
    name: "Red Chilli Powder",
    category: "spices",
    price: 249,
    weight: "200 g",
    eyebrow: "Stone-Ground",
    tagline: "Vivid colour · Slow-milled in small lots",
    description:
      "Those same chillies, sun-dried and ground on stone. A spoonful colours a whole pot deep red — the everyday secret behind rogan josh and wazwan.",
    icon: "powder",
    photo: "/images/photos/red-chilli-powder.jpg",
    featured: true,
  },
  {
    slug: "dried-chilli",
    name: "Dried Chilli",
    category: "spices",
    price: 600,
    weight: "500 g",
    eyebrow: "Kashmiri Lal Mirch",
    tagline: "Deep red · Prized for colour, gentle heat",
    description:
      "The famous Kashmiri chilli — long, wrinkled and blood-red. More colour than fire; it lends dishes a warm crimson without overwhelming the tongue.",
    icon: "chilli",
    photo: "/images/photos/dried-chilli.jpg",
  },
  {
    slug: "snow-mountain-garlic",
    name: "Snow Mountain Garlic",
    category: "spices",
    price: 399,
    weight: "100 g",
    eyebrow: "Single-Clove · High Himalaya",
    tagline: "Small & amber · Fiercely aromatic",
    description:
      "The rare single-clove garlic of the high Himalaya — small, amber and fiercely aromatic. Grown wild above the tree line and cured slowly.",
    icon: "chinar",
    photo: "/images/photos/snow-mountain-garlic.jpg",
  },
  {
    slug: "kehwa",
    name: "Kehwa",
    category: "teas",
    price: 349,
    weight: "100 g",
    eyebrow: "Brewed in a Samovar",
    tagline: "Green tea, saffron & rose",
    description:
      "The traditional Kashmiri infusion — green tea leaves blended with saffron, crushed almond, cardamom and dried rose. Brewed in a samovar and poured with love.",
    icon: "chinar",
    photo: "/images/photos/kehwa.jpg",
    featured: true,
  },
  {
    slug: "black-forest-honey",
    name: "Black Forest Honey",
    category: "honey",
    price: 900,
    weight: "500 g",
    eyebrow: "Raw & Unfiltered",
    tagline: "Dark & resinous · High-pine forest",
    description:
      "Slow-drawn from hives among the high pine forest — dark, resinous and full-bodied, unheated and unfiltered so every trace of the forest stays in the jar.",
    icon: "honey",
    photo: "/images/photos/black-forest-honey.jpg",
    featured: true,
  },
  {
    slug: "acacia-honey",
    name: "Acacia Honey",
    category: "honey",
    price: 900,
    weight: "500 g",
    eyebrow: "Raw & Unfiltered",
    tagline: "Pale & delicate · Blossom nectar",
    description:
      "Light gold and slow to crystallise — drawn from acacia blossom on the valley floor. Mild, floral and clean, with none of the bitterness.",
    icon: "honey",
    photo: "/images/photos/acacia-honey.jpg",
  },
  {
    slug: "saffron",
    name: "Saffron",
    category: "saffron-wellness",
    price: 400,
    weight: "1 g",
    eyebrow: "Mongra · First-Light Picked",
    tagline: "First-light picked · 100% Kashmir",
    description:
      "Deep-crimson stigmas plucked at first light and dried the same day. A single pinch colours and perfumes a whole pot — floral, honeyed and unmistakable.",
    icon: "saffron",
    photo: "/images/photos/saffron.jpg",
    featured: true,
  },
  {
    slug: "sea-buckthorn",
    name: "Sea Buckthorn",
    category: "saffron-wellness",
    price: 599,
    weight: "150 g",
    eyebrow: "High-Altitude · Sharp & Tangy",
    tagline: "Bright orange · Gathered wild",
    description:
      "Bright orange berries gathered from thorny high-altitude shrubs and dried whole. Sharp, tangy and extraordinarily rich in vitamin C.",
    icon: "berry",
    photo: "/images/photos/sea-buckthorn.jpg",
  },
  {
    slug: "basil-seeds",
    name: "Basil Seeds",
    category: "saffron-wellness",
    price: 199,
    weight: "150 g",
    eyebrow: "Cooling Sabja",
    tagline: "For sherbet, falooda & cold milk",
    description:
      "Fine black sabja seeds that swell to a soft jelly in water. Cooling and gentle, they are stirred into sherbet, falooda and cold milk through the summer.",
    icon: "chinar",
    photo: "/images/photos/basil-seeds.jpg",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.category === slug);
}

export function getProduct(categorySlug: string, productSlug: string): Product | undefined {
  return products.find(
    (p) => p.category === categorySlug && p.slug === productSlug
  );
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
