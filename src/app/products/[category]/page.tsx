import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory, getProductsByCategory } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  return {
    title: `${cat.name} — Tul Kul`,
    description: cat.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  const items = getProductsByCategory(category);

  return (
    <div>
      <Reveal className="mb-14">
        <span className="eyebrow text-rust">{cat.tagline}</span>
        <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
          {cat.name}
        </h1>
        <p className="mt-3 max-w-xl font-serif text-lg italic text-text-emphasis">
          {cat.description}
        </p>
      </Reveal>

      {items.length === 0 ? (
        <p className="text-walnut-light">
          More from this harvest is on its way.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 pt-6 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 80}>
              <ProductCard product={p} index={i} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
