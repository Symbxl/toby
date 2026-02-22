"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Star, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";

export default function Hero() {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const featured = products[0]; // Power Chew Bone

  const handleAdd = () => {
    addItem({
      name: featured.name,
      category: featured.category,
      price: featured.price,
      image: featured.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <section className="relative overflow-hidden bg-peach paw-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-tennis/30 text-bark text-xs font-bold mb-6">
              <span className="animate-wag inline-block">🐕</span>
              New Collection Just Dropped!
            </div>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-bark mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Toys tough
              <br />
              enough for
              <br />
              <span className="text-coral">your pup.</span>
            </h1>

            <p className="text-lg text-bark/55 max-w-md mb-8 leading-relaxed font-medium">
              Vet-approved, drool-tested, and built to survive even the most
              enthusiastic tail-waggers. From squeakers to tug ropes — we&apos;ve
              got fetch covered.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <a
                href="/toys"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-bark text-cream font-extrabold rounded-full hover:bg-bark-light transition-all text-sm hover-boop"
              >
                Shop Best Sellers
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="/toys"
                className="inline-flex items-center justify-center px-7 py-3.5 border-2 border-bark/15 text-bark font-bold rounded-full hover:border-bark/30 hover:bg-cream transition-all text-sm"
              >
                Browse Categories
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {["🐕", "🦮", "🐩", "🐶"].map((emoji, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full bg-white border-2 border-cream flex items-center justify-center text-sm"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="text-golden fill-golden" />
                  ))}
                </div>
                <p className="text-xs text-bark/40 font-semibold mt-0.5">
                  2,400+ happy pups &amp; counting
                </p>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center relative">
            <div className="absolute w-[420px] h-[420px] rounded-full bg-tennis/20 blur-sm" />

            <div className="relative bg-white rounded-3xl p-8 soft-shadow w-[380px]">
              <div className="absolute -top-3 -right-3">
                <span className="sale-badge">Best Seller</span>
              </div>

              <div className="w-full h-64 rounded-2xl overflow-hidden relative mb-6">
                <Image
                  src={featured.image}
                  alt={featured.name}
                  fill
                  className="object-cover"
                  sizes="350px"
                  priority
                />
              </div>

              <p className="text-xs font-bold text-bark/30 uppercase tracking-wider mb-1">
                {featured.category}
              </p>
              <h3
                className="text-xl text-bark mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {featured.name}
              </h3>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="text-golden fill-golden" />
                  ))}
                </div>
                <span className="text-xs text-bark/40 font-semibold">
                  ({featured.reviews})
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-bark">
                    ${featured.price.toFixed(2)}
                  </span>
                  {featured.oldPrice && (
                    <span className="text-sm text-bark/30 line-through">
                      ${featured.oldPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                <button
                  onClick={handleAdd}
                  className={`px-5 py-2 font-bold text-sm rounded-full transition-colors hover-boop ${
                    added
                      ? "bg-sage text-white"
                      : "bg-coral text-white hover:bg-coral/90"
                  }`}
                >
                  {added ? (
                    <span className="flex items-center gap-1">
                      <Check size={14} />
                      Added!
                    </span>
                  ) : (
                    "Add to Cart"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full" preserveAspectRatio="none">
          <path d="M0,40 C360,80 720,0 1440,40 L1440,60 L0,60 Z" fill="#fdf6ee" />
        </svg>
      </div>
    </section>
  );
}
