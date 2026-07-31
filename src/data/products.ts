// Product & category data for the catalog. Edit this file to add/remove/update
// catalog content — no other code needs to change (pages read from here).
//
// Image paths point at generated placeholder SVGs under /public/products/.
// TODO: replace placeholder images with real product photography.

export type CategorySlug = 'nuts' | 'dried-fruits' | 'candied-fruits' | 'mixes';

export interface Category {
  slug: CategorySlug;
  title: string;
  description: string;
  heroImage: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  origin: string;
  image: string;
}

export const categories: Category[] = [
  {
    slug: 'nuts',
    title: 'Nuts',
    description:
      'Raw, roasted and blanched nuts sourced from trusted growing regions, packed in bulk for wholesale and private-label supply.',
    heroImage: '/products/categories/nuts.svg',
  },
  {
    slug: 'dried-fruits',
    title: 'Dried Fruits',
    description:
      'Naturally and sun-dried fruit with no added sugar options, selected for consistent size, color and moisture content.',
    heroImage: '/products/categories/dried-fruits.svg',
  },
  {
    slug: 'candied-fruits',
    title: 'Candied Fruits',
    description:
      'Glacé and candied fruit pieces for bakery, confectionery and retail snack applications.',
    heroImage: '/products/categories/candied-fruits.svg',
  },
  {
    slug: 'mixes',
    title: 'Fruit-Nut Mixes',
    description:
      'Custom and classic nut, fruit and dried-fruit blends, formulated to spec or ready-made for retail packing.',
    heroImage: '/products/categories/mixes.svg',
  },
];

export const products: Product[] = [
  // Nuts
  {
    slug: 'blanched-peanuts-argentina',
    name: 'Blanched Peanuts — Argentina',
    category: 'nuts',
    origin: 'Argentina',
    image: '/products/nuts/blanched-peanuts-argentina.svg',
  },
  {
    slug: 'raw-cashew-halves-vietnam',
    name: 'Raw Cashew Halves — Vietnam',
    category: 'nuts',
    origin: 'Vietnam',
    image: '/products/nuts/raw-cashew-halves-vietnam.svg',
  },
  {
    slug: 'roasted-almonds-usa',
    name: 'Roasted Almonds — USA',
    category: 'nuts',
    origin: 'USA',
    image: '/products/nuts/roasted-almonds-usa.svg',
  },
  {
    slug: 'walnut-kernels-chile',
    name: 'Walnut Kernels — Chile',
    category: 'nuts',
    origin: 'Chile',
    image: '/products/nuts/walnut-kernels-chile.svg',
  },
  {
    slug: 'pistachio-kernels-iran',
    name: 'Pistachio Kernels — Iran',
    category: 'nuts',
    origin: 'Iran',
    image: '/products/nuts/pistachio-kernels-iran.svg',
  },
  {
    slug: 'hazelnuts-georgia',
    name: 'Hazelnuts — Georgia',
    category: 'nuts',
    origin: 'Georgia',
    image: '/products/nuts/hazelnuts-georgia.svg',
  },

  // Dried Fruits
  {
    slug: 'dried-apricots-uzbekistan',
    name: 'Dried Apricots — Uzbekistan',
    category: 'dried-fruits',
    origin: 'Uzbekistan',
    image: '/products/dried-fruits/dried-apricots-uzbekistan.svg',
  },
  {
    slug: 'pitted-prunes-chile',
    name: 'Pitted Prunes — Chile',
    category: 'dried-fruits',
    origin: 'Chile',
    image: '/products/dried-fruits/pitted-prunes-chile.svg',
  },
  {
    slug: 'dried-figs-turkey',
    name: 'Dried Figs — Turkey',
    category: 'dried-fruits',
    origin: 'Turkey',
    image: '/products/dried-fruits/dried-figs-turkey.svg',
  },
  {
    slug: 'sultana-raisins-uzbekistan',
    name: 'Sultana Raisins — Uzbekistan',
    category: 'dried-fruits',
    origin: 'Uzbekistan',
    image: '/products/dried-fruits/sultana-raisins-uzbekistan.svg',
  },
  {
    slug: 'dried-cranberries-usa',
    name: 'Dried Cranberries — USA',
    category: 'dried-fruits',
    origin: 'USA',
    image: '/products/dried-fruits/dried-cranberries-usa.svg',
  },
  {
    slug: 'dried-mango-slices-thailand',
    name: 'Dried Mango Slices — Thailand',
    category: 'dried-fruits',
    origin: 'Thailand',
    image: '/products/dried-fruits/dried-mango-slices-thailand.svg',
  },

  // Candied Fruits
  {
    slug: 'candied-pineapple-thailand',
    name: 'Candied Pineapple — Thailand',
    category: 'candied-fruits',
    origin: 'Thailand',
    image: '/products/candied-fruits/candied-pineapple-thailand.svg',
  },
  {
    slug: 'candied-papaya-thailand',
    name: 'Candied Papaya — Thailand',
    category: 'candied-fruits',
    origin: 'Thailand',
    image: '/products/candied-fruits/candied-papaya-thailand.svg',
  },
  {
    slug: 'candied-ginger-china',
    name: 'Candied Ginger — China',
    category: 'candied-fruits',
    origin: 'China',
    image: '/products/candied-fruits/candied-ginger-china.svg',
  },
  {
    slug: 'candied-orange-peel-spain',
    name: 'Candied Orange Peel — Spain',
    category: 'candied-fruits',
    origin: 'Spain',
    image: '/products/candied-fruits/candied-orange-peel-spain.svg',
  },
  {
    slug: 'candied-cherries-turkey',
    name: 'Candied Cherries — Turkey',
    category: 'candied-fruits',
    origin: 'Turkey',
    image: '/products/candied-fruits/candied-cherries-turkey.svg',
  },
  {
    slug: 'candied-kiwi-china',
    name: 'Candied Kiwi — China',
    category: 'candied-fruits',
    origin: 'China',
    image: '/products/candied-fruits/candied-kiwi-china.svg',
  },

  // Fruit-Nut Mixes
  {
    slug: 'nut-fruit-trail-mix-russia',
    name: 'Nut & Fruit Trail Mix — Russia',
    category: 'mixes',
    origin: 'Russia',
    image: '/products/mixes/nut-fruit-trail-mix-russia.svg',
  },
  {
    slug: 'tropical-fruit-nut-mix-thailand',
    name: 'Tropical Fruit & Nut Mix — Thailand',
    category: 'mixes',
    origin: 'Thailand',
    image: '/products/mixes/tropical-fruit-nut-mix-thailand.svg',
  },
  {
    slug: 'berry-nut-energy-mix-usa',
    name: 'Berry & Nut Energy Mix — USA',
    category: 'mixes',
    origin: 'USA',
    image: '/products/mixes/berry-nut-energy-mix-usa.svg',
  },
  {
    slug: 'classic-snack-mix-russia',
    name: 'Classic Snack Mix — Russia',
    category: 'mixes',
    origin: 'Russia',
    image: '/products/mixes/classic-snack-mix-russia.svg',
  },
  {
    slug: 'protein-power-mix-vietnam',
    name: 'Protein Power Mix — Vietnam',
    category: 'mixes',
    origin: 'Vietnam',
    image: '/products/mixes/protein-power-mix-vietnam.svg',
  },
  {
    slug: 'office-snack-mix-russia',
    name: 'Office Snack Mix — Russia',
    category: 'mixes',
    origin: 'Russia',
    image: '/products/mixes/office-snack-mix-russia.svg',
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.category === slug);
}
