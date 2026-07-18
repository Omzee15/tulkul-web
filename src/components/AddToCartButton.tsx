"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { useCart } from "@/components/CartProvider";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [pulse, setPulse] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        addItem(product);
        setPulse(true);
        setTimeout(() => setPulse(false), 500);
      }}
      className={`w-full rounded-full bg-rust px-6 py-3 text-sm font-medium uppercase tracking-wider text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-rust-dark hover:shadow-[0_10px_24px_rgba(143,58,36,0.35)] active:translate-y-0 sm:w-auto ${
        pulse ? "animate-bump" : ""
      }`}
    >
      Add to Cart
    </button>
  );
}
