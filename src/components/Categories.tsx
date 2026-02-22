"use client";

import { ArrowRight } from "lucide-react";

const categories = [
  {
    name: "Chew Toys",
    count: 24,
    emoji: "🦴",
    desc: "For the heavy chewers",
    bg: "bg-golden-light",
    hoverBg: "hover:bg-golden-light/80",
  },
  {
    name: "Fetch Toys",
    count: 18,
    emoji: "🎾",
    desc: "Go long, come back happy",
    bg: "bg-tennis/25",
    hoverBg: "hover:bg-tennis/35",
  },
  {
    name: "Tug Toys",
    count: 12,
    emoji: "🪢",
    desc: "Ropes, rings & braids",
    bg: "bg-sky-light",
    hoverBg: "hover:bg-sky-light/80",
  },
  {
    name: "Plush Toys",
    count: 31,
    emoji: "🧸",
    desc: "Soft, squeaky cuddle pals",
    bg: "bg-coral-light",
    hoverBg: "hover:bg-coral-light/80",
  },
  {
    name: "Interactive",
    count: 15,
    emoji: "🧩",
    desc: "Puzzles & treat dispensers",
    bg: "bg-sage-light",
    hoverBg: "hover:bg-sage-light/80",
  },
  {
    name: "Dental Toys",
    count: 9,
    emoji: "🦷",
    desc: "Clean teeth while they play",
    bg: "bg-sky-light/50",
    hoverBg: "hover:bg-sky-light",
  },
];

export default function Categories() {
  return (
    <section id="categories" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sage font-extrabold text-xs tracking-widest uppercase mb-3">
            Browse by Type
          </p>
          <h2
            className="text-3xl sm:text-4xl text-bark mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Find their new favorite
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href={`/toys?category=${encodeURIComponent(cat.name)}`}
              className={`group ${cat.bg} ${cat.hoverBg} rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                {cat.emoji}
              </div>
              <h3 className="text-sm font-extrabold text-bark mb-0.5">
                {cat.name}
              </h3>
              <p className="text-[11px] text-bark/40 font-semibold mb-2">
                {cat.desc}
              </p>
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-bark/25 group-hover:text-bark/50 transition-colors uppercase tracking-wider">
                {cat.count} items
                <ArrowRight size={10} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
