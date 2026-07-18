import type { Metadata } from "next";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "All Products — Tul Kul",
  description: "The whole harvest from Kashmir — dry fruits, nuts, spices, teas, honey and saffron.",
};

export default function AllProductsPage() {
  return (
    <div>
      <Reveal className="mb-14">
        <span className="eyebrow text-rust">Everything from the valley</span>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
          All Products
        </h1>
        <p className="mt-3 max-w-xl font-serif text-lg italic text-text-emphasis">
          Hand-picked, sun-dried and sealed with nothing added — one page to
          a harvest.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-x-8 gap-y-14 pt-6 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 80}>
            <ProductCard product={p} index={i} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
