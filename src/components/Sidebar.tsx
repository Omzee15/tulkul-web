"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/products";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="lg:sticky lg:top-24">
        <h2 className="font-serif text-lg text-ink">Our Products</h2>
        <nav className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          <Link
            href="/products"
            className={`shrink-0 rounded-md px-3 py-2 text-sm transition-colors lg:rounded-none lg:border-l-2 lg:px-3 ${
              pathname === "/products"
                ? "bg-rust text-cream lg:border-rust lg:bg-transparent lg:text-rust"
                : "bg-paper text-walnut hover:text-rust lg:border-transparent lg:bg-transparent"
            }`}
          >
            All Products
          </Link>
          {categories.map((c) => {
            const href = `/products/${c.slug}`;
            const active = pathname.startsWith(href);
            return (
              <Link
                key={c.slug}
                href={href}
                className={`shrink-0 rounded-md px-3 py-2 text-sm transition-colors lg:rounded-none lg:border-l-2 lg:px-3 ${
                  active
                    ? "bg-rust text-cream lg:border-rust lg:bg-transparent lg:text-rust"
                    : "bg-paper text-walnut hover:text-rust lg:border-transparent lg:bg-transparent"
                }`}
              >
                {c.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
