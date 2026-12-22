import { NextResponse } from "next/server";
import Stripe from "stripe";
import { PRODUCTS_BY_ID } from "@/lib/products";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(request) {
  try {
    const { items } = await request.json();

    // Validate and build line items from server-side product data
    // (never trust prices sent from the client)
    if (!Array.isArray(items) || items.length === 0 || items.length > 20) {
      return NextResponse.json({ error: "Invalid cart" }, { status: 400 });
    }

    const line_items = items.map((item) => {
      const product = PRODUCTS_BY_ID[item?.productId];
      if (!product) {
        throw new Error(`Unknown product: ${item?.productId}`);
      }
      if (!Number.isInteger(item.qty) || item.qty < 1 || item.qty > 10) {
        throw new Error("Invalid quantity");
      }
      if (!product.sizes.includes(item.size) || !product.colors.includes(item.color)) {
        throw new Error("Invalid size or color");
      }
      return {
        price_data: {
          currency: "usd",
          product_data: {
            name: product.name,
            description: `${item.size} / ${item.color}`,
          },
          unit_amount: Math.round(product.price * 100), // Stripe uses cents
        },
        quantity: item.qty,
      };
    });

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      shipping_address_collection: {
        allowed_countries: ["US", "CA", "GB", "AU"], // add more as needed
      },
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
