"use client";

import { Send } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-bark rounded-3xl overflow-hidden">
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-bark-light/30 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-tennis/10 rounded-full blur-[60px]" />

          <div className="relative px-8 sm:px-16 py-14 sm:py-16 text-center">
            <span className="text-4xl mb-4 block">🐾</span>
            <h2
              className="text-3xl sm:text-4xl text-cream mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Join the pack!
            </h2>
            <p className="text-cream/50 text-base max-w-md mx-auto mb-8 font-medium">
              Get 10% off your first order, early access to new toys, and
              exclusive deals for our pack members.
            </p>

            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="good-dog@email.com"
                className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/10 text-cream placeholder-cream/30 text-sm font-semibold focus:outline-none focus:border-tennis/50 focus:ring-2 focus:ring-tennis/20 transition-all"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-tennis text-bark font-extrabold text-sm rounded-full hover:bg-tennis-dark transition-colors hover-boop"
              >
                <Send size={15} />
                Subscribe
              </button>
            </form>

            <p className="text-cream/25 text-xs mt-4 font-medium">
              No spam, ever. Unsubscribe anytime. We&apos;re good boys too.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
