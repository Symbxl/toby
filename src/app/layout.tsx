import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Toby Toys | Fun, Durable Dog Toys Your Pup Will Love",
  description:
    "Shop Toby Toys for tough, safe, and ridiculously fun dog toys. Chew toys, fetch toys, tug toys, and more — built to survive even the most enthusiastic chewers.",
  openGraph: {
    title: "Toby Toys | Fun, Durable Dog Toys Your Pup Will Love",
    description:
      "Tough, safe, and ridiculously fun dog toys. Built to survive even the most enthusiastic chewers.",
    images: [{ url: "/toby.png", width: 1200, height: 630, alt: "Toby Toys" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Toby Toys | Fun, Durable Dog Toys Your Pup Will Love",
    description:
      "Tough, safe, and ridiculously fun dog toys. Built to survive even the most enthusiastic chewers.",
    images: ["/toby.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Lilita+One&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
