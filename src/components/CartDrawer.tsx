"use client";

import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    items,
    drawerOpen,
    totalItems,
    totalPrice,
    setDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <>
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity"
          onClick={() => setDrawer(false)}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-cream z-50 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-bark/10">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-bark" />
            <h2 className="text-lg font-extrabold text-bark">Your Cart</h2>
            {totalItems > 0 && (
              <span className="ml-1 px-2 py-0.5 bg-coral text-white text-[10px] font-bold rounded-full">
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={() => setDrawer(false)}
            className="w-8 h-8 rounded-full hover:bg-bark/5 flex items-center justify-center transition-colors"
          >
            <X size={18} className="text-bark/50" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <span className="text-6xl mb-4">🐾</span>
            <p className="text-lg font-extrabold text-bark mb-2">
              Cart&apos;s empty!
            </p>
            <p className="text-sm text-bark/40 font-medium mb-6">
              Your pup is waiting for some new toys.
            </p>
            <button
              onClick={() => setDrawer(false)}
              className="px-6 py-3 bg-bark text-cream font-bold text-sm rounded-full hover:bg-bark-light transition-colors"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.name}
                  className="flex gap-4 bg-white rounded-xl p-4 border border-bark/5"
                >
                  <div className="w-16 h-16 rounded-xl bg-peach overflow-hidden shrink-0 relative">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-bark/30 uppercase tracking-wider">
                      {item.product.category}
                    </p>
                    <p className="text-sm font-extrabold text-bark truncate">
                      {item.product.name}
                    </p>
                    <p className="text-sm font-bold text-bark/60 mt-0.5">
                      ${item.product.price.toFixed(2)}
                    </p>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.name, item.quantity - 1)
                          }
                          className="w-7 h-7 rounded-lg bg-bark/5 hover:bg-bark/10 flex items-center justify-center transition-colors"
                        >
                          <Minus size={12} className="text-bark/60" />
                        </button>
                        <span className="w-8 text-center text-sm font-extrabold text-bark">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.name, item.quantity + 1)
                          }
                          className="w-7 h-7 rounded-lg bg-bark/5 hover:bg-bark/10 flex items-center justify-center transition-colors"
                        >
                          <Plus size={12} className="text-bark/60" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.product.name)}
                        className="w-7 h-7 rounded-lg hover:bg-coral-light flex items-center justify-center transition-colors"
                      >
                        <Trash2 size={13} className="text-bark/30 hover:text-coral" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 py-5 border-t border-bark/10 bg-white space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-bark/50">
                  Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""})
                </span>
                <span className="text-xl font-extrabold text-bark">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              {totalPrice < 35 ? (
                <p className="text-xs text-bark/40 font-semibold text-center bg-peach rounded-lg py-2">
                  🚚 Add ${(35 - totalPrice).toFixed(2)} more for{" "}
                  <span className="text-bark font-extrabold">free shipping!</span>
                </p>
              ) : (
                <p className="text-xs text-sage font-bold text-center bg-sage-light rounded-lg py-2">
                  ✅ You&apos;ve unlocked free shipping!
                </p>
              )}

              <button className="w-full py-3.5 bg-bark text-cream font-extrabold text-sm rounded-full hover:bg-bark-light transition-colors hover-boop">
                Checkout — ${totalPrice.toFixed(2)}
              </button>

              <button
                onClick={clearCart}
                className="w-full py-2 text-xs font-bold text-bark/25 hover:text-coral transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
