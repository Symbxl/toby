"use client";

import { useState } from "react";
import { ShoppingBag, Menu, X, Search, Heart, Dog } from "lucide-react";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { label: "Shop All", href: "/toys" },
  { label: "Categories", href: "/toys" },
  { label: "Best Sellers", href: "/toys" },
  { label: "About", href: "/#about" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, toggleDrawer } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-bark/5">
      <div className="bg-bark text-cream text-center text-xs font-bold py-2 tracking-wide">
        🐾 FREE SHIPPING on orders over $35! &nbsp;|&nbsp; Use code{" "}
        <span className="text-tennis">GOODBOY</span> for 15% off
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <a href="/" className="flex items-center gap-2 hover-wiggle">
          <div className="w-9 h-9 rounded-full bg-tennis flex items-center justify-center">
            <Dog size={20} className="text-bark" />
          </div>
          <span
            className="text-2xl tracking-tight text-bark"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Toby Toys
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-bold text-bark/60 hover:text-bark transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/toys"
            className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full hover:bg-bark/5 transition-colors"
          >
            <Search size={18} className="text-bark/50" />
          </a>
          <button className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full hover:bg-bark/5 transition-colors relative">
            <Heart size={18} className="text-bark/50" />
          </button>
          <button
            onClick={toggleDrawer}
            className="relative w-9 h-9 flex items-center justify-center rounded-full bg-bark text-cream hover:bg-bark-light transition-colors hover-boop"
          >
            <ShoppingBag size={16} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-coral text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {totalItems > 9 ? "9+" : totalItems}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden ml-1 p-1.5 text-bark"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-cream border-t border-bark/5 px-6 py-5 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-bold text-bark/70 hover:text-bark py-1"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
