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
    id: "TCC Oversized Long Sleeve",
    name: "TCC Oversized Long Sleeve",
    category: "Shirts",
    price: 40.0, 
    description:
      "A portion of the profit will be donated to Morgan's Message",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black"],
    image: "/images/Oversized_LongSleeve.png", 
  },
  {
    id: "TCC Oversized Hoodie",
    name: "TCC Oversized Hoodie",
    category: "Hoodies",
    price: 60.0,
    description:
      "A portion of the profit will be donated to Morgan's Message",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Heather Grey"],
    image: "/images/Oversized_Hoodie.png",
  },
];

// Quick lookup by ID (used by the checkout API)
export const PRODUCTS_BY_ID = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, p])
);

