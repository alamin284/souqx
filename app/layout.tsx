import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SouqX — Premium Lifestyle & Electronics",
  description:
    "Sophisticated lifestyle collections balancing elegance, modern technology, and contemporary design.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
