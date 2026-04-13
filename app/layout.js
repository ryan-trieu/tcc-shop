import "./globals.css";

export const metadata = {
  title: "Shop | Take Care Culture",
  description:
    "Premium apparel by Take Care Culture. T-shirts, hoodies, joggers, and caps designed for those who take care.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
