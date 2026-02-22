"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, ShoppingBag, Heart, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";
import type { Product } from "@/data/products";

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="product-card bg-white border border-bark/5 overflow-hidden group">
      <div className="relative">
        <div className="w-full aspect-square relative bg-warm-gray">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        </div>

        {product.badge && (
          <span className={`absolute top-3 left-3 ${product.badgeClass}`}>
            {product.badge}
          </span>
        )}

        <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white">
          <Heart size={14} className="text-bark/40" />
        </button>

        <button
          onClick={handleAdd}
          className={`absolute bottom-3 left-3 right-3 py-2.5 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 ${
            added
              ? "bg-sage text-white"
              : "bg-bark text-cream hover:bg-bark-light"
          }`}
        >
          {added ? (
            <>
              <Check size={13} />
              Added!
            </>
          ) : (
            <>
              <ShoppingBag size={13} />
              Quick Add
            </>
          )}
        </button>
      </div>

      <div className="p-4">
        <p className="text-[10px] font-bold text-bark/30 uppercase tracking-wider mb-0.5">
          {product.category}
        </p>
        <h3 className="text-sm font-extrabold text-bark mb-1.5 leading-tight">
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5 mb-2">
          <div className="flex gap-px">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={10}
                className={
                  i < Math.floor(product.rating)
                    ? "text-golden fill-golden"
                    : "text-bark/10"
                }
              />
            ))}
          </div>
          <span className="text-[10px] text-bark/30 font-semibold">
            ({product.reviews})
          </span>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-lg font-extrabold text-bark">
            ${product.price.toFixed(2)}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-bark/25 line-through">
              ${product.oldPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  // Show first 8 on the homepage
  const featured = products.slice(0, 8);

  return (
    <section id="products" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-coral font-extrabold text-xs tracking-widest uppercase mb-3">
            🐾 Tail-Wagging Favorites
          </p>
          <h2
            className="text-3xl sm:text-4xl text-bark mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Toys they can&apos;t put down
          </h2>
          <p className="text-bark/45 text-base max-w-md mx-auto font-medium">
            Tested by real dogs. Approved by picky pups. Built to last way
            longer than your average chew.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="/toys"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-bark/15 text-bark font-bold rounded-full hover:border-bark/30 hover:bg-white transition-all text-sm"
          >
            View All Toys →
          </a>
        </div>
      </div>
    </section>
  );
}

export { ProductCard };
