import { redirect } from "next/navigation";
import Stripe from "stripe";

// Always check Stripe on each visit; never serve a cached confirmation.
export const dynamic = "force-dynamic";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

async function isPaidSession(sessionId) {
  // Checkout Session IDs look like cs_test_... / cs_live_...
  if (typeof sessionId !== "string" || !sessionId.startsWith("cs_")) return false;
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return session.payment_status === "paid";
  } catch {
    return false; // unknown/invalid session
  }
}

export default async function SuccessPage({ searchParams }) {
  const paid = await isPaidSession(searchParams?.session_id);
  if (!paid) redirect("/");

  return (
    <div className="success-page">
      <div className="success-box">
        <div className="success-check">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1>Order Confirmed!</h1>
        <p>Thank you for your purchase. You will receive a confirmation email shortly with your order details.</p>
        <p>We appreciate you supporting Take Care Culture.</p>
        <a href="/">Continue Shopping</a>
      </div>
    </div>
  );
}
