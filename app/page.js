"use client";

import { useState, useEffect } from "react";
import { PRODUCTS } from "@/lib/products";

/* ───── tiny icons (inline SVG) ───── */
const CartIcon = ({ count }) => (
  <div style={{ position: "relative", cursor: "pointer" }}>
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
    {count > 0 && (
      <span style={{ position: "absolute", top: -6, right: -8, background: "#e8567f", color: "#fff", fontSize: 11, fontWeight: 700, borderRadius: "50%", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {count}
      </span>
    )}
  </div>
);

const CloseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
);

const MinusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12" /></svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>
);

/* ───── placeholder product image ───── */
const PlaceholderImage = ({ category, color, image }) => {
  // If a real image path exists, use it
  if (image) {
    return (
      <div style={{ width: "100%", aspectRatio: "1/1", borderRadius: 12, overflow: "hidden" }}>
        <img src={image} alt={category} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    );
  }

  const icons = {
    "T-shirts": (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        <path d="M20 20L10 30V35L20 32V65H60V32L70 35V30L60 20H50C50 25.5228 45.5228 30 40 30C34.4772 30 30 25.5228 30 20H20Z" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" />
      </svg>
    ),
    Hoodies: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        <path d="M20 20L8 32V40L18 37V65H62V37L72 40V32L60 20H52C52 26.6274 46.6274 32 40 32C33.3726 32 28 26.6274 28 20H20Z" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" />
        <path d="M35 20V30C35 33 37 35 40 35C43 35 45 33 45 30V20" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" fill="none" />
      </svg>
    ),
    Sweatpants: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        <path d="M25 15H55V35L50 70H44L40 40L36 70H30L25 35V15Z" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" />
      </svg>
    ),
    Hats: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        <ellipse cx="40" cy="48" rx="28" ry="8" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" />
        <path d="M18 48C18 48 20 25 40 25C60 25 62 48 62 48" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" />
        <path d="M12 48H68" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
      </svg>
    ),
  };

  return (
    <div style={{ width: "100%", aspectRatio: "1/1", background: "linear-gradient(135deg, rgba(42,130,147,0.4), rgba(180,80,130,0.35))", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderRadius: 12, gap: 10 }}>
      {icons[category]}
      <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, fontFamily: "'Cormorant Garamond', serif", letterSpacing: 1 }}>
        {color || ""}
      </span>
    </div>
  );
};

/* ───── main shop page ───── */
export default function ShopPage() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [addedFeedback, setAddedFeedback] = useState(null);
  const [checkingOut, setCheckingOut] = useState(false);

  const addToCart = (product, size, color) => {
    const key = `${product.id}-${size}-${color}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { key, product, size, color, qty: 1 }];
    });
    setAddedFeedback(key);
    setTimeout(() => setAddedFeedback(null), 1200);
  };

  const updateQty = (key, delta) => {
    setCart((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: Math.max(0, i.qty + delta) } : i)).filter((i) => i.qty > 0)
    );
  };

  const removeItem = (key) => setCart((prev) => prev.filter((i) => i.key !== key));

  const cartTotal = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const handleCheckout = async () => {
    setCheckingOut(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((item) => ({
            productId: item.product.id,
            size: item.size,
            color: item.color,
            qty: item.qty,
          })),
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <>
      <div className="tcc-shop">
        {/* NAV */}
        <nav className="tcc-nav">
          <div className="tcc-nav-logo">Take Care Culture</div>
          <ul className="tcc-nav-links">
            <li><a href="https://takecareculturehp.mystrikingly.com/">Home</a></li>
            <li><a href="#" className="active">Shop</a></li>
            <li>
              <div onClick={() => setCartOpen(true)}>
                <CartIcon count={cartCount} />
              </div>
            </li>
          </ul>
        </nav>

        {/* HERO */}
        <div className="tcc-hero">
          <h1>THE <span>SHOP</span></h1>
          <p>Premium apparel designed for those who take care — of themselves, their training, and their community.</p>
        </div>

        {/* PRODUCT GRID */}
        <div className="tcc-grid">
          {PRODUCTS.map((p) => (
            <div
              key={p.id}
              className="tcc-card"
              onClick={() => {
                setSelectedProduct(p);
                setSelectedSize(p.sizes[0] === "One Size" ? "One Size" : "");
                setSelectedColor("");
              }}
            >
              <div className="tcc-card-img">
                <PlaceholderImage category={p.category} image={p.image} />
              </div>
              <div className="tcc-card-body">
                <div className="tcc-card-cat">{p.category}</div>
                <div className="tcc-card-name">{p.name}</div>
                <div className="tcc-card-desc">{p.description}</div>
                <div className="tcc-card-price">${p.price.toFixed(2)}</div>
              </div>
            </div>
          ))}
        </div>

        {/* PRODUCT MODAL */}
        {selectedProduct && (
          <div className="tcc-overlay" onClick={(e) => { if (e.target === e.currentTarget) setSelectedProduct(null); }}>
            <div className="tcc-modal">
              <div style={{ padding: "8px" }}>
                <PlaceholderImage category={selectedProduct.category} color={selectedColor} image={selectedProduct.image} />
              </div>
              <div className="tcc-modal-header">
                <div>
                  <div className="tcc-modal-cat">{selectedProduct.category}</div>
                  <div className="tcc-modal-name">{selectedProduct.name}</div>
                  <div className="tcc-modal-price">${selectedProduct.price.toFixed(2)}</div>
                </div>
                <button onClick={() => setSelectedProduct(null)}><CloseIcon /></button>
              </div>
              <div className="tcc-modal-body">
                <p className="tcc-modal-desc">{selectedProduct.description}</p>

                {selectedProduct.sizes[0] !== "One Size" && (
                  <>
                    <div className="tcc-option-label">Size</div>
                    <div className="tcc-option-group">
                      {selectedProduct.sizes.map((s) => (
                        <button key={s} className={`tcc-option-btn ${selectedSize === s ? "selected" : ""}`} onClick={() => setSelectedSize(s)}>{s}</button>
                      ))}
                    </div>
                  </>
                )}

                <div className="tcc-option-label">Color</div>
                <div className="tcc-option-group">
                  {selectedProduct.colors.map((c) => (
                    <button key={c} className={`tcc-option-btn ${selectedColor === c ? "selected" : ""}`} onClick={() => setSelectedColor(c)}>{c}</button>
                  ))}
                </div>

                <button
                  className={`tcc-add-btn ${addedFeedback === `${selectedProduct.id}-${selectedSize}-${selectedColor}` ? "added" : ""}`}
                  disabled={!selectedSize || !selectedColor}
                  onClick={() => addToCart(selectedProduct, selectedSize, selectedColor)}
                >
                  {addedFeedback === `${selectedProduct.id}-${selectedSize}-${selectedColor}`
                    ? "Added to Cart ✓"
                    : !selectedSize || !selectedColor
                    ? "Select options"
                    : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CART DRAWER */}
        {cartOpen && (
          <>
            <div className="tcc-overlay" style={{ zIndex: 250 }} onClick={() => setCartOpen(false)} />
            <div className="tcc-cart-drawer">
              <div className="tcc-cart-header">
                <h2>Your Cart ({cartCount})</h2>
                <button onClick={() => setCartOpen(false)}><CloseIcon /></button>
              </div>

              {cart.length === 0 ? (
                <div className="tcc-cart-empty">
                  <p>Your cart is empty.</p>
                  <p style={{ marginTop: 8, fontSize: 13 }}>Browse the collection and add items to get started.</p>
                </div>
              ) : (
                <>
                  <div className="tcc-cart-items">
                    {cart.map((item) => (
                      <div key={item.key} className="tcc-cart-item">
                        <div className="tcc-cart-item-thumb">
                          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", textAlign: "center", lineHeight: 1.2 }}>
                            {item.product.category.slice(0, 3)}
                          </span>
                        </div>
                        <div className="tcc-cart-item-info">
                          <div className="tcc-cart-item-name">{item.product.name}</div>
                          <div className="tcc-cart-item-variant">{item.size} / {item.color}</div>
                          <div className="tcc-cart-item-controls">
                            <button className="tcc-qty-btn" onClick={() => updateQty(item.key, -1)}><MinusIcon /></button>
                            <span className="tcc-cart-item-qty">{item.qty}</span>
                            <button className="tcc-qty-btn" onClick={() => updateQty(item.key, 1)}><PlusIcon /></button>
                          </div>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                          <div className="tcc-cart-item-price">${(item.product.price * item.qty).toFixed(2)}</div>
                          <button className="tcc-remove-btn" onClick={() => removeItem(item.key)}><TrashIcon /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="tcc-cart-footer">
                    <div className="tcc-cart-total">
                      <span>Total</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <button className="tcc-checkout-btn" disabled={checkingOut} onClick={handleCheckout}>
                      {checkingOut ? "Redirecting..." : "Checkout"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </>
        )}

        {/* FOOTER */}
        <footer className="tcc-footer">
          © {new Date().getFullYear()} Take Care Culture. All rights reserved.
        </footer>
      </div>
    </>
  );
}
