"use client";

import Image from "next/image";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Jessica & Cooper",
    breed: "Golden Retriever",
    text: "Cooper destroys EVERYTHING. The Power Chew Bone has lasted 3 months and counting. I'm genuinely shocked. Buying 5 more.",
    rating: 5,
    avatar: "/pup1.png",
  },
  {
    name: "Marcus & Bella",
    breed: "German Shepherd",
    text: "The puzzle treat ball keeps Bella busy for hours. She used to chew furniture out of boredom — not anymore! Best purchase ever.",
    rating: 5,
    avatar: "/pup2.png",
  },
  {
    name: "Sarah & Mochi",
    breed: "French Bulldog",
    text: "Mochi is OBSESSED with the Plush Duck Buddy. She carries it everywhere. The squeaker still works after 2 months of constant squeezing.",
    rating: 5,
    avatar: "/pup3.png",
  },
  {
    name: "Dave & Thor",
    breed: "Pit Bull Mix",
    text: "Finally a company that makes toys for power chewers. Thor has met his match with the Mega Tug Rope. We play tug every single day.",
    rating: 5,
    avatar: "/pup4.png",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-sky font-extrabold text-xs tracking-widest uppercase mb-3">
            Happy Pups Club
          </p>
          <h2
            className="text-3xl sm:text-4xl text-bark mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Don&apos;t take our word for it
          </h2>
          <p className="text-bark/45 text-base font-medium">
            2,400+ five-star reviews from dogs (and their humans).
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="bg-cream rounded-2xl overflow-hidden border border-bark/5 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Big pup photo */}
              <div className="w-full h-48 relative bg-peach">
                <Image
                  src={review.avatar}
                  alt={review.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              <div className="p-5">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star
                      key={j}
                      size={13}
                      className="text-golden fill-golden"
                    />
                  ))}
                </div>

                <p className="text-sm text-bark/60 leading-relaxed mb-4 font-medium">
                  &ldquo;{review.text}&rdquo;
                </p>

                <div>
                  <p className="text-sm font-extrabold text-bark">
                    {review.name}
                  </p>
                  <p className="text-[11px] text-bark/30 font-semibold">
                    {review.breed}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
