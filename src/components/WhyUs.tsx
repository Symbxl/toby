"use client";

import { Shield, Leaf, Truck, Heart, Recycle, Award } from "lucide-react";

const perks = [
  {
    icon: Shield,
    title: "Tough-Tested",
    desc: "Every toy is tested by real dogs of all sizes and bite strengths before we sell it.",
    color: "text-coral",
    bg: "bg-coral-light",
  },
  {
    icon: Leaf,
    title: "Non-Toxic Materials",
    desc: "BPA-free, phthalate-free, and made with pet-safe dyes. Your pup's health comes first.",
    color: "text-sage",
    bg: "bg-sage-light",
  },
  {
    icon: Truck,
    title: "Free Shipping $35+",
    desc: "Fast, free delivery on orders over $35. Most orders arrive in 2-4 business days.",
    color: "text-sky",
    bg: "bg-sky-light",
  },
  {
    icon: Heart,
    title: "Happiness Guarantee",
    desc: "Not a tail-wagger? Return any toy within 30 days for a full refund. No questions asked.",
    color: "text-golden",
    bg: "bg-golden-light",
  },
  {
    icon: Recycle,
    title: "Eco-Friendly",
    desc: "Recycled packaging, sustainable materials, and 1% of sales donated to rescue shelters.",
    color: "text-tennis-dark",
    bg: "bg-tennis/20",
  },
  {
    icon: Award,
    title: "Vet Approved",
    desc: "Designed with veterinarians to promote dental health and safe, enriching play.",
    color: "text-bark-light",
    bg: "bg-peach",
  },
];

export default function WhyUs() {
  return (
    <section id="about" className="py-20 paw-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-golden font-extrabold text-xs tracking-widest uppercase mb-3">
            Why Toby Toys?
          </p>
          <h2
            className="text-3xl sm:text-4xl text-bark mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Made by dog people,
            <br />
            for dog people.
          </h2>
          <p className="text-bark/45 text-base max-w-lg mx-auto font-medium">
            We started Toby Toys because our own dogs destroyed everything.
            So we built toys that actually last.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {perks.map((perk) => (
            <div
              key={perk.title}
              className="bg-white rounded-2xl p-6 border border-bark/5 soft-shadow hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-11 h-11 rounded-xl ${perk.bg} flex items-center justify-center mb-4`}
              >
                <perk.icon size={20} className={perk.color} />
              </div>
              <h3 className="text-sm font-extrabold text-bark mb-1.5">
                {perk.title}
              </h3>
              <p className="text-sm text-bark/45 leading-relaxed font-medium">
                {perk.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
