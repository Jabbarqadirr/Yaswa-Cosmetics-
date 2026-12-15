import type { CategorySlug, CourseInfo, Product, ProductOption } from "./types";

/**
 * Demo catalogue. Placeholder photos (four per product, 1:1) live in
 * /public/images/products and are built by `npm run photos` from
 * scripts/photo-manifest.json. Replace with real photography by keeping the same
 * file names, or point `images` at any URL allowed in next.config.ts.
 */

type Seed = {
  name: string;
  category: CategorySlug;
  price: number;
  compareAtPrice?: number;
  rating?: number;
  reviewCount?: number;
  short: string;
  description: string;
  howToUse: string;
  ingredients?: string;
  options?: ProductOption[];
  badges?: Product["badges"];
  stock?: number;
  tags?: string[];
  skinTypes?: Product["skinTypes"];
  finish?: Product["finish"];
  course?: CourseInfo;
  createdAt?: string;
};

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const COSMETIC_INGREDIENTS =
  "Talc, Mica, Dimethicone, Magnesium Stearate, Caprylic/Capric Triglyceride, Silica, Tocopherol (Vitamin E), Phenoxyethanol. May contain: CI 77891, CI 77491, CI 77492, CI 77499, CI 77007.";

const seeds: Seed[] = [
  // Eyeshadow palettes
  {
    name: "Golden Hour Eyeshadow Palette",
    category: "eyeshadow-palettes",
    price: 3450,
    compareAtPrice: 3950,
    rating: 4.9,
    reviewCount: 214,
    short: "18 warm mattes and molten golds for sunset-soaked eyes.",
    description:
      "Golden Hour pairs creamy transition mattes with foiled champagne and bronze shimmers. Every shade is pressed for intense colour payoff that blends without patchiness and stays put through long Karachi evenings.",
    howToUse:
      "Sweep a light matte across the lid as a base. Build depth in the crease with a fluffy brush, then press shimmers onto the centre of the lid with a fingertip or damp brush.",
    options: [{ name: "Size", values: ["18 Pan", "9 Pan Mini"] }],
    badges: ["bestseller"],
    finish: "Shimmer",
    skinTypes: ["All"],
    tags: ["warm", "gold", "everyday"],
  },
  {
    name: "Noir Velvet Eyeshadow Palette",
    category: "eyeshadow-palettes",
    price: 3650,
    rating: 4.8,
    reviewCount: 156,
    short: "Smoky charcoals, espresso browns and a single gold accent.",
    description:
      "Built for the perfect smoky eye, Noir Velvet layers velvety blacks and deep browns with one statement gold. Blendable, low fallout and buildable from soft daytime haze to full evening drama.",
    howToUse:
      "Start with the mid-brown in the crease, smoke out the black along the lash line and outer corner, and finish with gold on the centre of the lid.",
    badges: ["new"],
    finish: "Matte",
    skinTypes: ["All"],
    tags: ["smoky", "evening"],
    createdAt: "2026-11-20",
  },
  {
    name: "Rose Mehndi Eyeshadow Palette",
    category: "eyeshadow-palettes",
    price: 2950,
    compareAtPrice: 3500,
    rating: 4.7,
    reviewCount: 98,
    short: "Rosy mauves and henna reds for bridal and festive looks.",
    description:
      "Rose Mehndi captures festive season in 12 shades: dusty roses, henna reds and pearlescent pinks that flatter warm and olive undertones.",
    howToUse:
      "Use the rose matte as a transition shade, deepen with the henna red and top the lid with pearl pink for dimension.",
    finish: "Satin",
    skinTypes: ["All"],
    tags: ["bridal", "festive", "pink"],
  },
  {
    name: "Desert Bloom Eyeshadow Palette",
    category: "eyeshadow-palettes",
    price: 2650,
    rating: 4.6,
    reviewCount: 71,
    short: "Terracotta, sand and copper in 9 everyday shades.",
    description:
      "A compact, travel-friendly palette of earthy terracottas and soft copper shimmers. Everything you need for a polished daytime eye.",
    howToUse: "Blend sand through the crease, terracotta on the outer third, copper on the lid.",
    finish: "Matte",
    skinTypes: ["All"],
    tags: ["everyday", "travel"],
  },
  // Highlighter palettes
  {
    name: "Champagne Glow Highlighter Palette",
    category: "highlighter-palettes",
    price: 2850,
    compareAtPrice: 3250,
    rating: 4.9,
    reviewCount: 187,
    short: "Four finely milled highlighters from pearl to rose gold.",
    description:
      "Champagne Glow melts into skin with a wet-look sheen and zero glitter chunks. Layer shades for a custom glow, or wear one alone for a subtle sheen.",
    howToUse:
      "Tap a fan brush into the shade and sweep across the high points of the face: cheekbones, brow bone, bridge of the nose and cupid's bow.",
    badges: ["bestseller"],
    finish: "Shimmer",
    skinTypes: ["All", "Dry", "Combination"],
    tags: ["glow", "gold"],
  },
  {
    name: "Moonlit Pearl Highlighter Palette",
    category: "highlighter-palettes",
    price: 2650,
    rating: 4.7,
    reviewCount: 64,
    short: "Cool pearl and icy lilac tones for fair to medium skin.",
    description:
      "A cool-toned highlighter trio with a soft-focus pearl finish that catches light beautifully in photos.",
    howToUse: "Apply with a small tapered brush and build gradually.",
    finish: "Shimmer",
    skinTypes: ["All"],
    tags: ["cool", "pearl"],
  },
  // Mousse base
  {
    name: "Silk Veil Mousse Base",
    category: "mousse-base",
    price: 2250,
    compareAtPrice: 2600,
    rating: 4.8,
    reviewCount: 241,
    short: "Whipped mousse foundation with a soft matte, breathable finish.",
    description:
      "Silk Veil glides on like air and sets to a velvet finish that blurs pores. Medium, buildable coverage in shades created for South Asian undertones.",
    howToUse:
      "Warm a small amount between fingertips and press into skin, or buff with a dense brush. Build coverage where needed.",
    options: [{ name: "Shade", values: ["Ivory 01", "Sand 02", "Honey 03", "Caramel 04", "Mocha 05"] }],
    badges: ["bestseller"],
    finish: "Matte",
    skinTypes: ["Oily", "Combination"],
    tags: ["foundation", "base"],
  },
  {
    name: "Dewy Cloud Mousse Base",
    category: "mousse-base",
    price: 2350,
    rating: 4.6,
    reviewCount: 88,
    short: "Hydrating mousse for a fresh, radiant skin finish.",
    description:
      "Infused with hyaluronic acid and light-reflecting pearls, Dewy Cloud gives dry skin a plump, glowing finish without heaviness.",
    howToUse: "Dot onto the face and blend outward with a damp sponge.",
    options: [{ name: "Shade", values: ["Porcelain 01", "Beige 02", "Golden 03", "Tan 04"] }],
    badges: ["new"],
    finish: "Dewy",
    skinTypes: ["Dry", "Sensitive"],
    tags: ["foundation", "hydrating"],
    createdAt: "2026-12-01",
  },
  // Loose powder
  {
    name: "Velvet Set Loose Powder",
    category: "loose-powder",
    price: 1850,
    compareAtPrice: 2200,
    rating: 4.8,
    reviewCount: 302,
    short: "Translucent setting powder that blurs and locks makeup for 12 hours.",
    description:
      "An ultra-fine, flashback-free setting powder that controls shine and softens texture. Perfect for baking and everyday setting alike.",
    howToUse:
      "Press onto the face with a puff, or bake under the eyes for 3 to 5 minutes, then dust away the excess.",
    options: [{ name: "Shade", values: ["Translucent", "Banana", "Peach"] }],
    badges: ["bestseller"],
    finish: "Matte",
    skinTypes: ["All", "Oily"],
    tags: ["setting", "powder"],
  },
  {
    name: "Luminous Silk Loose Powder",
    category: "loose-powder",
    price: 1950,
    rating: 4.5,
    reviewCount: 57,
    short: "Light-diffusing powder with a soft satin glow.",
    description:
      "Sets makeup while keeping skin luminous. Micro-pearls add a candlelit sheen without looking oily.",
    howToUse: "Dust lightly with a large fluffy brush.",
    finish: "Satin",
    skinTypes: ["Dry", "Combination"],
    tags: ["setting", "glow"],
  },
  // Wet cake
  {
    name: "Pro Finish Wet Cake",
    category: "wet-cake",
    price: 1650,
    compareAtPrice: 1900,
    rating: 4.7,
    reviewCount: 176,
    short: "Full-coverage wet and dry cake foundation loved by artists.",
    description:
      "Use dry for a natural finish or with a damp sponge for full, long-wear coverage. A bridal-makeup staple in professional kits.",
    howToUse: "Dampen a sponge, swipe across the cake and press onto skin in layers.",
    options: [{ name: "Shade", values: ["W1", "W2", "W3", "W4", "W5", "W6"] }],
    finish: "Matte",
    skinTypes: ["Oily", "Combination"],
    tags: ["foundation", "bridal", "pro"],
  },
  {
    name: "Satin Wet Cake Duo",
    category: "wet-cake",
    price: 2450,
    rating: 4.6,
    reviewCount: 49,
    short: "Two-shade wet cake for base and contour in one compact.",
    description: "A complementary pair of shades for perfecting and sculpting with a single compact.",
    howToUse: "Use the lighter shade all over and the deeper shade to contour.",
    finish: "Satin",
    skinTypes: ["All"],
    tags: ["contour", "base"],
  },
  // Skin shiner
  {
    name: "Liquid Gold Skin Shiner",
    category: "skin-shiner",
    price: 1950,
    compareAtPrice: 2300,
    rating: 4.8,
    reviewCount: 133,
    short: "Body and face shimmer drops for a molten golden glow.",
    description:
      "Lightweight shimmer drops that mix into moisturiser or wear alone for luminous shoulders, collarbones and cheeks.",
    howToUse: "Shake well. Mix one or two drops with moisturiser or tap directly onto high points.",
    options: [{ name: "Shade", values: ["24K Gold", "Rose Gold", "Pearl"] }],
    badges: ["limited"],
    finish: "Metallic",
    skinTypes: ["All"],
    tags: ["body", "glow"],
  },
  {
    name: "Bronze Silk Skin Shiner",
    category: "skin-shiner",
    price: 1850,
    rating: 4.5,
    reviewCount: 42,
    short: "Sheer bronze shimmer for a sun-kissed finish.",
    description: "A warm bronze shimmer with a sheer, buildable tint for deep and tan skin tones.",
    howToUse: "Apply with fingertips or a damp sponge and blend outward.",
    finish: "Shimmer",
    skinTypes: ["All"],
    tags: ["body", "bronze"],
  },
  // Cake liner palettes
  {
    name: "Graphic Muse Cake Liner Palette",
    category: "cake-liner-palettes",
    price: 2450,
    compareAtPrice: 2850,
    rating: 4.7,
    reviewCount: 91,
    short: "8 water-activated liners from jet black to electric gold.",
    description:
      "Activate with a drop of water for crisp, smudge-proof lines. Mix shades for custom colours and graphic looks.",
    howToUse: "Wet an angled liner brush, swirl into the cake and draw your line in short strokes.",
    badges: ["new"],
    finish: "Matte",
    skinTypes: ["All"],
    tags: ["liner", "graphic"],
    createdAt: "2026-11-28",
  },
  {
    name: "Classic Kohl Cake Liner Duo",
    category: "cake-liner-palettes",
    price: 1450,
    rating: 4.6,
    reviewCount: 66,
    short: "Deep black and espresso brown for the perfect wing.",
    description: "A two-shade essential for classic wings and tightlining, waterproof once set.",
    howToUse: "Activate with water and apply with a fine brush.",
    finish: "Matte",
    skinTypes: ["All"],
    tags: ["liner", "classic"],
  },
  // Skincare
  {
    name: "Saffron Radiance Serum",
    category: "skincare",
    price: 2950,
    compareAtPrice: 3400,
    rating: 4.8,
    reviewCount: 198,
    short: "Brightening serum with saffron, niacinamide and vitamin C.",
    description:
      "A silky serum that targets dullness and uneven tone, leaving skin visibly brighter in four weeks.",
    howToUse: "Apply 3 to 4 drops morning and night after cleansing. Follow with moisturiser and SPF.",
    ingredients:
      "Aqua, Niacinamide, Glycerin, Crocus Sativus (Saffron) Flower Extract, Ascorbyl Glucoside, Sodium Hyaluronate, Panthenol, Phenoxyethanol.",
    options: [{ name: "Size", values: ["30 ml", "50 ml"] }],
    badges: ["bestseller"],
    skinTypes: ["All"],
    tags: ["serum", "brightening"],
  },
  {
    name: "Rose Petal Gel Cleanser",
    category: "skincare",
    price: 1450,
    rating: 4.6,
    reviewCount: 112,
    short: "Gentle, low-foam cleanser that removes makeup without stripping.",
    description: "A soothing gel infused with rose water and aloe for a clean, comfortable feel.",
    howToUse: "Massage onto damp skin and rinse with lukewarm water.",
    ingredients: "Aqua, Rosa Damascena Flower Water, Coco-Glucoside, Glycerin, Aloe Barbadensis Leaf Juice.",
    skinTypes: ["All", "Sensitive"],
    tags: ["cleanser"],
  },
  {
    name: "Velvet Night Repair Cream",
    category: "skincare",
    price: 3250,
    rating: 4.7,
    reviewCount: 76,
    short: "Rich overnight cream with ceramides and bakuchiol.",
    description: "Restores the moisture barrier overnight for softer, smoother skin by morning.",
    howToUse: "Warm a pea-sized amount and press into face and neck as the last step at night.",
    ingredients: "Aqua, Shea Butter, Ceramide NP, Bakuchiol, Squalane, Glycerin, Tocopherol.",
    badges: ["new"],
    skinTypes: ["Dry", "Combination"],
    tags: ["moisturiser", "night"],
    createdAt: "2026-12-05",
  },
  {
    name: "Gold Dust Prep Primer",
    category: "skincare",
    price: 2150,
    compareAtPrice: 2500,
    rating: 4.6,
    reviewCount: 84,
    short: "Pore-blurring primer with a whisper of gold.",
    description: "Smooths texture and grips makeup for longer wear, with a soft golden radiance.",
    howToUse: "Apply a thin layer after moisturiser and wait 60 seconds before base.",
    ingredients: "Dimethicone, Cyclopentasiloxane, Mica, Glycerin, Tocopherol.",
    skinTypes: ["Oily", "Combination"],
    tags: ["primer", "prep"],
  },
  {
    name: "Hydra Mist Setting Spray",
    category: "skincare",
    price: 1650,
    rating: 4.5,
    reviewCount: 58,
    short: "Refreshing setting mist with rose and hyaluronic acid.",
    description: "Melts powders into skin and keeps makeup fresh in heat and humidity.",
    howToUse: "Hold 20 cm from the face and mist in an X and T motion.",
    ingredients: "Aqua, Rosa Damascena Flower Water, Sodium Hyaluronate, Glycerin.",
    skinTypes: ["All"],
    tags: ["setting", "mist"],
  },
  // Hair products
  {
    name: "Argan Gold Hair Elixir",
    category: "hair-products",
    price: 2450,
    compareAtPrice: 2850,
    rating: 4.8,
    reviewCount: 167,
    short: "Lightweight argan and camellia oil for frizz-free shine.",
    description: "Tames frizz, protects against heat and adds mirror shine without weighing hair down.",
    howToUse: "Warm 2 to 3 drops in palms and smooth through mid-lengths and ends.",
    ingredients: "Argania Spinosa Kernel Oil, Camellia Japonica Seed Oil, Cyclomethicone, Tocopherol, Parfum.",
    badges: ["bestseller"],
    tags: ["oil", "frizz"],
  },
  {
    name: "Keratin Silk Hair Mask",
    category: "hair-products",
    price: 2150,
    rating: 4.7,
    reviewCount: 93,
    short: "Weekly repair mask with keratin and shea butter.",
    description: "Deeply nourishes dry, colour-treated hair and restores softness after one use.",
    howToUse: "Apply to towel-dried hair, leave for 10 minutes and rinse thoroughly.",
    ingredients: "Aqua, Cetearyl Alcohol, Butyrospermum Parkii Butter, Hydrolyzed Keratin, Panthenol.",
    options: [{ name: "Size", values: ["200 ml", "500 ml"] }],
    tags: ["mask", "repair"],
  },
  {
    name: "Amla & Bhringraj Hair Oil",
    category: "hair-products",
    price: 1250,
    compareAtPrice: 1450,
    rating: 4.6,
    reviewCount: 211,
    short: "Traditional strengthening oil for roots and growth.",
    description: "A time-honoured blend of amla, bhringraj and coconut oil for stronger, healthier hair.",
    howToUse: "Massage into the scalp, leave for at least one hour or overnight, then wash.",
    ingredients: "Cocos Nucifera Oil, Emblica Officinalis Extract, Eclipta Alba Extract, Sesamum Indicum Oil.",
    tags: ["oil", "growth"],
  },
  {
    name: "Heat Shield Styling Spray",
    category: "hair-products",
    price: 1550,
    rating: 4.5,
    reviewCount: 47,
    short: "Protects hair up to 230°C with flexible hold.",
    description: "A weightless mist that shields hair from styling heat while adding soft hold.",
    howToUse: "Spray evenly onto damp or dry hair before blow-drying or using hot tools.",
    ingredients: "Aqua, PVP, Hydrolyzed Wheat Protein, Panthenol, Parfum.",
    badges: ["new"],
    tags: ["styling", "heat protection"],
    createdAt: "2026-11-15",
  },
  {
    name: "Silk Bond Shampoo",
    category: "hair-products",
    price: 1350,
    rating: 4.4,
    reviewCount: 39,
    short: "Sulphate-free shampoo for soft, colour-safe hair.",
    description: "Cleanses gently while maintaining moisture and colour vibrancy.",
    howToUse: "Lather into wet hair, massage the scalp and rinse.",
    ingredients: "Aqua, Sodium Cocoyl Isethionate, Cocamidopropyl Betaine, Glycerin, Hydrolyzed Silk.",
    tags: ["shampoo", "colour safe"],
  },
  // Courses
  {
    name: "Professional Makeup Artistry Course",
    category: "courses",
    price: 45000,
    compareAtPrice: 55000,
    rating: 4.9,
    reviewCount: 128,
    short: "Six-week certification from skin prep to bridal glam.",
    description:
      "Our flagship course covers skin prep, colour theory, base perfection, eye artistry, bridal and party looks, and building a professional kit. Hands-on practice on live models in our Karachi studio.",
    howToUse:
      "Reserve your seat online. Our team will contact you on WhatsApp to confirm your batch and share the kit list.",
    ingredients: "Includes: starter brush set, course workbook, certificate of completion.",
    badges: ["bestseller"],
    stock: 12,
    tags: ["makeup", "certification"],
    course: {
      duration: "6 weeks",
      level: "Beginner",
      mode: "In studio",
      sessions: 18,
      startDate: "2027-01-12",
      certificate: true,
    },
  },
  {
    name: "Bridal Makeup Masterclass",
    category: "courses",
    price: 25000,
    rating: 4.9,
    reviewCount: 74,
    short: "Two-day intensive on long-wear bridal and walima looks.",
    description:
      "Master traditional and soft-glam bridal looks, long-wear base techniques for heat, and lash and jewellery styling.",
    howToUse: "Reserve online and we'll confirm your seat on WhatsApp.",
    ingredients: "Includes: practice products, lunch on both days, certificate.",
    stock: 8,
    tags: ["bridal", "masterclass"],
    course: {
      duration: "2 days",
      level: "Intermediate",
      mode: "In studio",
      sessions: 2,
      startDate: "2027-01-25",
      certificate: true,
    },
  },
  {
    name: "Hair Styling Essentials Course",
    category: "courses",
    price: 30000,
    compareAtPrice: 35000,
    rating: 4.8,
    reviewCount: 61,
    short: "Blow-dries, curls, braids and occasion updos.",
    description:
      "A four-week practical course covering hair prep, blow-dry techniques, heat styling, braids and party updos.",
    howToUse: "Reserve online and we'll confirm your batch on WhatsApp.",
    ingredients: "Includes: styling tool kit, workbook, certificate.",
    stock: 10,
    tags: ["hair", "styling"],
    course: {
      duration: "4 weeks",
      level: "Beginner",
      mode: "In studio",
      sessions: 12,
      startDate: "2027-02-02",
      certificate: true,
    },
  },
  {
    name: "Self-Makeup Online Workshop",
    category: "courses",
    price: 7500,
    rating: 4.7,
    reviewCount: 152,
    short: "Learn your perfect everyday and party look from home.",
    description: "A live online workshop tailored to your face shape, skin type and existing products.",
    howToUse: "Reserve online. The Zoom link is shared on WhatsApp a day before the workshop.",
    ingredients: "Includes: recording access for 30 days and a personalised product list.",
    badges: ["new"],
    stock: 30,
    tags: ["online", "self makeup"],
    course: {
      duration: "3 hours",
      level: "All levels",
      mode: "Online",
      sessions: 1,
      startDate: "2027-01-08",
      certificate: false,
    },
    createdAt: "2026-12-10",
  },
];

export const products: Product[] = seeds.map((s, i) => {
  const slug = slugify(s.name);
  return {
    id: `ysw-${String(i + 1).padStart(3, "0")}`,
    slug,
    sku: `YSW-${String(1000 + i + 1)}`,
    name: s.name,
    category: s.category,
    price: s.price,
    compareAtPrice: s.compareAtPrice,
    images: [1, 2, 3, 4].map((n) => `/images/products/${slug}-${n}.webp`),
    rating: s.rating ?? 4.6,
    reviewCount: s.reviewCount ?? 20,
    shortDescription: s.short,
    description: s.description,
    howToUse: s.howToUse,
    ingredients: s.ingredients ?? COSMETIC_INGREDIENTS,
    options: s.options,
    badges: s.badges,
    stock: s.stock ?? 50,
    tags: s.tags ?? [],
    skinTypes: s.skinTypes,
    finish: s.finish,
    course: s.course,
    createdAt: s.createdAt ?? "2026-09-01",
  };
});
