// ──────────────────────────────────────────────
// PRODUCT CATALOG
// ──────────────────────────────────────────────
// Edit this file to add, remove, or update products.
// The same data is used by the shop page AND the checkout API,
// so prices are always in sync and can't be tampered with from the client.
//
// When you have real product images, replace the `image` field
// with a path like "/images/tcc-classic-tee.jpg" and drop the
// file into the /public/images/ folder.
// ──────────────────────────────────────────────

export const PRODUCTS = [
  {
    id: "tcc-classic-tee",
    name: "TCC Classic Tee",
    category: "T-shirts",
    price: 35.0, 
    description:
      "Premium cotton tee with the Take Care Culture logo. Soft, breathable, and built to move with you.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["White", "Black", "Teal"],
    image: "/images/tshirt.jpg", 
  },
  {
    id: "tcc-essentials-hoodie",
    name: "TCC Essentials Hoodie",
    category: "Hoodies",
    price: 65.0,
    description:
      "Heavyweight fleece hoodie with embroidered Take Care Culture branding. Perfect for warm-ups and cool-downs.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Black", "Heather Grey"],
    image: null,
  },
  {
    id: "tcc-training-joggers",
    name: "TCC Training Joggers",
    category: "Sweatpants",
    price: 55.0,
    description:
      "Tapered joggers with zippered pockets. Designed for training sessions and everyday comfort.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Black", "Navy"],
    image: null,
  },
  {
    id: "tcc-snapback-cap",
    name: "TCC Snapback Cap",
    category: "Hats",
    price: 30.0,
    description:
      "Structured snapback with embroidered Take Care Culture logo. One size fits most.",
    sizes: ["One Size"],
    colors: ["Black", "White", "Teal"],
    image: null,
  },
];

// Quick lookup by ID (used by the checkout API)
export const PRODUCTS_BY_ID = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, p])
);
