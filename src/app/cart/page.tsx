"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";
import Icon from "@/components/icons/Icon";

export default function CartPage() {
  const { items, setQty, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-serif text-4xl text-ink">Your cart is empty</h1>
        <p className="mt-3 text-walnut-light">
          Nothing gathered yet — go pick something from the harvest.
        </p>
        <Link
          href="/products"
          className="mt-8 inline-block rounded-full bg-rust px-8 py-3 text-sm font-medium uppercase tracking-wider text-cream hover:bg-rust-dark"
        >
          Shop the Harvest
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl text-ink">Your Cart</h1>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-3">
        <ul className="space-y-6 lg:col-span-2">
          {items.map((item) => (
            <li
              key={item.slug}
              className="flex gap-4 rounded-2xl border border-tan bg-paper p-4"
            >
              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-cream">
                <Icon name={item.icon} className="h-16 w-auto text-ink" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-serif text-xl text-ink">
                      {item.name}
                    </h2>
                    <p className="text-xs text-walnut">{item.weight}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    className="text-xs uppercase tracking-wider text-walnut-light hover:text-rust"
                  >
                    Remove
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQty(item.slug, item.qty - 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-tan-dark text-walnut hover:border-rust hover:text-rust"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-ink">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(item.slug, item.qty + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-tan-dark text-walnut hover:border-rust hover:text-rust"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-medium text-rust">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="h-fit rounded-2xl border border-tan bg-paper p-6">
          <h2 className="font-serif text-2xl text-ink">Order Summary</h2>
          <div className="mt-6 flex justify-between text-sm text-walnut-light">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm text-walnut-light">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="mt-4 flex justify-between border-t border-tan-dark/50 pt-4 font-medium text-ink">
            <span>Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <button
            type="button"
            disabled
            title="Online payments are coming soon"
            className="mt-6 w-full cursor-not-allowed rounded-full bg-tan-dark px-6 py-3 text-sm font-medium uppercase tracking-wider text-walnut-light"
          >
            Checkout — Coming Soon
          </button>
          <p className="mt-3 text-center text-xs text-walnut-light">
            Online payments will be available shortly.
          </p>
        </div>
      </div>
    </div>
  );
}
