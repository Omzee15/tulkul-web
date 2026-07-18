"use client";

import { useCart } from "@/components/CartProvider";

export default function CartToast() {
  const { toast } = useCart();

  if (!toast) return null;

  return (
    <div
      key={toast.id}
      className="animate-toast-in pointer-events-none fixed left-1/2 top-20 z-[100] -translate-x-1/2"
    >
      <div className="flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm text-dark-heading shadow-[0_12px_32px_rgba(47,32,19,0.35)]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-ochre">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        {toast.message}
      </div>
    </div>
  );
}
