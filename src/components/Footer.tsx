"use client";

import { Dog } from "lucide-react";

const shopLinks = [
  "All Toys",
  "Chew Toys",
  "Fetch Toys",
  "Tug Toys",
  "Plush Toys",
  "Interactive Toys",
  "Dental Toys",
];

const helpLinks = [
  "Shipping & Returns",
  "Size Guide",
  "FAQ",
  "Contact Us",
  "Track Order",
];

const companyLinks = [
  "About Us",
  "Our Story",
  "Shelter Partners",
  "Blog",
  "Careers",
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-bark/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-tennis flex items-center justify-center">
                <Dog size={16} className="text-bark" />
              </div>
              <span
                className="text-xl text-bark"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Toby Toys
              </span>
            </a>
            <p className="text-sm text-bark/40 font-medium leading-relaxed mb-4">
              Tough, safe, and ridiculously fun dog toys. Built to survive
              even the most enthusiastic chewers.
            </p>
            <div className="flex gap-2">
              {["Instagram", "TikTok", "Facebook"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="px-3 py-1.5 rounded-lg bg-bark/5 text-xs font-bold text-bark/40 hover:text-bark hover:bg-bark/10 transition-all"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs font-extrabold text-bark uppercase tracking-wider mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5">
              {shopLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-bark/40 hover:text-bark font-medium transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-xs font-extrabold text-bark uppercase tracking-wider mb-4">
              Help
            </h4>
            <ul className="space-y-2.5">
              {helpLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-bark/40 hover:text-bark font-medium transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-extrabold text-bark uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-bark/40 hover:text-bark font-medium transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-bark/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-bark/25 font-semibold">
            &copy; {new Date().getFullYear()} Toby Toys. All rights reserved.
            Made with 🐾 for good dogs everywhere.
          </p>
          <div className="flex gap-5 text-xs text-bark/25 font-semibold">
            <a href="#" className="hover:text-bark transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-bark transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-bark transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
