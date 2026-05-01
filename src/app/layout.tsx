import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ekuru and Sons Resources | Engineering & Infrastructure Solutions",
  description: "Leading provider of transformer installation, building materials supply, water treatment, and street light installation in Nigeria.",
  keywords: "transformer installation, building materials, water cleaning, street light installation, Port Harcourt, Nigeria",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
