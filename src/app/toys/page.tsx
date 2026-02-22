"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  Search,
  SlidersHorizontal,
  X,
  Star,
  ShoppingBag,
  Check,
  ArrowUpDown,
  Heart,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { products, categories } from "@/data/products";
import type { Product } from "@/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type SortOption = "featured" | "price-low" | "price-high" | "rating" | "name";

function ToyCard({ product }: { product: Product }) {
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
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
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
        <p className="text-xs text-bark/40 leading-relaxed mb-2 line-clamp-2">
          {product.description}
        </p>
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
        <div className="flex items-center justify-between">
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
          <button
            onClick={handleAdd}
            className={`px-3 py-1.5 font-bold text-[10px] rounded-lg transition-colors ${
              added
                ? "bg-sage text-white"
                : "bg-bark/5 text-bark/50 hover:bg-bark hover:text-cream"
            }`}
          >
            {added ? "Added!" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ToysPageContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];

    // Category filter
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break; // featured = default order
    }

    return result;
  }, [searchQuery, activeCategory, sortBy]);

  const allCategories = ["All", ...categories];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream">
        {/* Page header */}
        <div className="bg-peach paw-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1
              className="text-3xl sm:text-4xl text-bark mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {activeCategory === "All" ? "All Toys" : activeCategory}
            </h1>
            <p className="text-bark/45 font-medium">
              {filtered.length} toy{filtered.length !== 1 ? "s" : ""} found
              {searchQuery && ` for "${searchQuery}"`}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Search + controls bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            {/* Search */}
            <div className="flex-1 relative">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-bark/30"
              />
              <input
                type="text"
                placeholder="Search toys..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3 rounded-xl bg-white border border-bark/10 text-bark text-sm font-semibold placeholder-bark/30 focus:outline-none focus:border-bark/25 focus:ring-2 focus:ring-bark/5 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-bark/5 flex items-center justify-center hover:bg-bark/10 transition-colors"
                >
                  <X size={12} className="text-bark/40" />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="flex gap-2">
              <div className="relative">
                <ArrowUpDown
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-bark/30 pointer-events-none"
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="pl-9 pr-4 py-3 rounded-xl bg-white border border-bark/10 text-bark text-sm font-semibold appearance-none focus:outline-none focus:border-bark/25 cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low → High</option>
                  <option value="price-high">Price: High → Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="name">A → Z</option>
                </select>
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`sm:hidden px-4 py-3 rounded-xl border text-sm font-bold flex items-center gap-2 transition-colors ${
                  showFilters
                    ? "bg-bark text-cream border-bark"
                    : "bg-white border-bark/10 text-bark/60"
                }`}
              >
                <SlidersHorizontal size={14} />
                Filter
              </button>
            </div>
          </div>

          <div className="flex gap-8">
            {/* Sidebar categories — desktop always visible, mobile toggle */}
            <aside
              className={`${
                showFilters ? "block" : "hidden"
              } sm:block w-full sm:w-56 shrink-0`}
            >
              <div className="sticky top-36">
                <h3 className="text-xs font-extrabold text-bark uppercase tracking-wider mb-4">
                  Categories
                </h3>
                <div className="space-y-1">
                  {allCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setActiveCategory(cat);
                        setShowFilters(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                        activeCategory === cat
                          ? "bg-bark text-cream"
                          : "text-bark/50 hover:bg-bark/5 hover:text-bark"
                      }`}
                    >
                      {cat}
                      <span className="ml-1 text-[10px] opacity-50">
                        (
                        {cat === "All"
                          ? products.length
                          : products.filter((p) => p.category === cat).length}
                        )
                      </span>
                    </button>
                  ))}
                </div>

                {/* Price filter hint */}
                <div className="mt-8 p-4 rounded-xl bg-peach border border-bark/5">
                  <p className="text-xs font-bold text-bark mb-1">
                    💡 Pro tip
                  </p>
                  <p className="text-[11px] text-bark/40 font-medium">
                    Use the sort dropdown to filter by price or rating!
                  </p>
                </div>
              </div>
            </aside>

            {/* Product grid */}
            <div className="flex-1">
              {filtered.length === 0 ? (
                <div className="text-center py-20">
                  <span className="text-5xl block mb-4">🐾</span>
                  <p className="text-lg font-extrabold text-bark mb-2">
                    No toys found
                  </p>
                  <p className="text-sm text-bark/40 font-medium mb-6">
                    Try a different search or category.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory("All");
                    }}
                    className="px-6 py-2.5 bg-bark text-cream font-bold text-sm rounded-full hover:bg-bark-light transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {filtered.map((product) => (
                    <ToyCard key={product.name} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function ToysPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-cream flex items-center justify-center">
          <span className="text-4xl animate-pulse">🐾</span>
        </div>
      }
    >
      <ToysPageContent />
    </Suspense>
  );
}
