"use client";

export default function SuccessPage() {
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
