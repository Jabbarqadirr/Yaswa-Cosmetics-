/** Makeup looks for the homepage look generator. Product slugs refer to data/products.ts. */
export type Occasion = "Everyday" | "Party" | "Bridal" | "Glow";

export interface Look {
  name: string;
  occasion: Occasion;
  steps: string[];
  products: string[];
}

export const occasions: Occasion[] = ["Everyday", "Party", "Bridal", "Glow"];

export const looks: Look[] = [
  {
    name: "Soft Office Nude",
    occasion: "Everyday",
    steps: ["Press a thin layer of mousse base", "Sweep a matte taupe through the crease", "Set the T-zone with loose powder"],
    products: ["silk-veil-mousse-base", "desert-bloom-eyeshadow-palette", "velvet-set-loose-powder"],
  },
  {
    name: "Fresh Five-Minute Face",
    occasion: "Everyday",
    steps: ["Prep with primer", "Spot-conceal with wet cake", "Finish with setting spray"],
    products: ["gold-dust-prep-primer", "pro-finish-wet-cake", "hydra-mist-setting-spray"],
  },
  {
    name: "Smoky Mehndi Night",
    occasion: "Party",
    steps: ["Pack a deep brown on the lid", "Smudge kohl along the lash line", "Tap gold on the centre of the lid"],
    products: ["noir-velvet-eyeshadow-palette", "classic-kohl-cake-liner-duo", "golden-hour-eyeshadow-palette"],
  },
  {
    name: "Graphic Liner Glam",
    occasion: "Party",
    steps: ["Draw a sharp wing with cake liner", "Add a pop of colour under the eye", "Lock it in with setting spray"],
    products: ["graphic-muse-cake-liner-palette", "rose-mehndi-eyeshadow-palette", "hydra-mist-setting-spray"],
  },
  {
    name: "Golden Baraat Bride",
    occasion: "Bridal",
    steps: ["Build full coverage with wet cake", "Layer warm golds on the lid", "Highlight cheekbones and brow bone"],
    products: ["pro-finish-wet-cake", "golden-hour-eyeshadow-palette", "champagne-glow-highlighter-palette"],
  },
  {
    name: "Rose Walima Glow",
    occasion: "Bridal",
    steps: ["Lay a satin base", "Blend rose shades into the crease", "Set with luminous powder"],
    products: ["dewy-cloud-mousse-base", "rose-mehndi-eyeshadow-palette", "luminous-silk-loose-powder"],
  },
  {
    name: "Glass Skin Glow",
    occasion: "Glow",
    steps: ["Two drops of serum before base", "Dab liquid shimmer on high points", "Mist to melt it all together"],
    products: ["saffron-radiance-serum", "liquid-gold-skin-shiner", "hydra-mist-setting-spray"],
  },
  {
    name: "Bronzed Summer Skin",
    occasion: "Glow",
    steps: ["Prime for grip", "Warm the face with bronze shimmer", "Highlight with pearl"],
    products: ["gold-dust-prep-primer", "bronze-silk-skin-shiner", "moonlit-pearl-highlighter-palette"],
  },
];
