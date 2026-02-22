"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// ── Types ──────────────────────────────────────────────

export interface CartProduct {
  name: string;
  category: string;
  price: number;
  image: string;
}

export interface CartItem {
  product: CartProduct;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  drawerOpen: boolean;
}

type CartAction =
  | { type: "ADD_ITEM"; product: CartProduct }
  | { type: "REMOVE_ITEM"; name: string }
  | { type: "UPDATE_QUANTITY"; name: string; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_DRAWER" }
  | { type: "SET_DRAWER"; open: boolean }
  | { type: "HYDRATE"; items: CartItem[] };

interface CartContextValue {
  items: CartItem[];
  drawerOpen: boolean;
  totalItems: number;
  totalPrice: number;
  addItem: (product: CartProduct) => void;
  removeItem: (name: string) => void;
  updateQuantity: (name: string, quantity: number) => void;
  clearCart: () => void;
  toggleDrawer: () => void;
  setDrawer: (open: boolean) => void;
}

// ── Reducer ────────────────────────────────────────────

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find(
        (i) => i.product.name === action.product.name
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.product.name === action.product.name
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { product: action.product, quantity: 1 }],
      };
    }
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((i) => i.product.name !== action.name),
      };
    case "UPDATE_QUANTITY": {
      if (action.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.product.name !== action.name),
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.name === action.name
            ? { ...i, quantity: action.quantity }
            : i
        ),
      };
    }
    case "CLEAR_CART":
      return { ...state, items: [] };
    case "TOGGLE_DRAWER":
      return { ...state, drawerOpen: !state.drawerOpen };
    case "SET_DRAWER":
      return { ...state, drawerOpen: action.open };
    case "HYDRATE":
      return { ...state, items: action.items };
    default:
      return state;
  }
}

// ── Context ────────────────────────────────────────────

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    drawerOpen: false,
  });

  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("toby-cart");
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        dispatch({ type: "HYDRATE", items: parsed });
      }
    } catch {
      // ignore bad data
    }
    setHydrated(true);
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("toby-cart", JSON.stringify(state.items));
    }
  }, [state.items, hydrated]);

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = state.items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );

  const value: CartContextValue = {
    items: state.items,
    drawerOpen: state.drawerOpen,
    totalItems,
    totalPrice,
    addItem: (product) => dispatch({ type: "ADD_ITEM", product }),
    removeItem: (name) => dispatch({ type: "REMOVE_ITEM", name }),
    updateQuantity: (name, quantity) =>
      dispatch({ type: "UPDATE_QUANTITY", name, quantity }),
    clearCart: () => dispatch({ type: "CLEAR_CART" }),
    toggleDrawer: () => dispatch({ type: "TOGGLE_DRAWER" }),
    setDrawer: (open) => dispatch({ type: "SET_DRAWER", open }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within <CartProvider>");
  return ctx;
}
