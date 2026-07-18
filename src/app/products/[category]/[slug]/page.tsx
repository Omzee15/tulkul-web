import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getProductsByCategory, products } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";
import Icon from "@/components/icons/Icon";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return products.map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const product = getProduct(category, slug);
  if (!product) return {};
  return {
    title: `${product.name} — Tul Kul`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const product = getProduct(category, slug);
  if (!product) notFound();

  const related = getProductsByCategory(category).filter(
    (p) => p.slug !== product.slug
  );

  return (
    <div>
      <nav className="mb-8 text-sm text-walnut-light">
        <Link href="/products" className="hover:text-rust">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/products/${category}`} className="capitalize hover:text-rust">
          {product.category.replace(/-/g, " ")}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 items-center gap-12 rounded-lg bg-paper p-8 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16">
        <Reveal direction="left" className="relative aspect-square w-full overflow-hidden rounded-md bg-tan">
          <Image
            src={product.photo}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
            priority
          />
          <div
            className="absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-rust bg-cream/95 shadow-md"
          >
            <Icon name={product.icon} className="h-8 w-auto text-rust" />
          </div>
        </Reveal>

        <Reveal direction="right" delay={140}>
          <div className="eyebrow text-rust">{product.eyebrow}</div>
          <h1 className="mt-3 font-serif text-5xl leading-none text-ink sm:text-6xl">
            {product.name}
          </h1>
          <div className="mt-3 font-serif text-xl italic text-walnut-light">
            {product.tagline}
          </div>

          <p className="mt-6 max-w-md leading-[1.85] text-walnut">
            {product.description}
          </p>

          <div className="signature mt-6">
            <span className="text-[11px] tracking-[0.28em] text-label">
              TUL KUL · KASHMIR
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-ink/10 pt-8">
            <div>
              <div className="text-2xl font-medium text-rust">
                {formatPrice(product.price)}
              </div>
              <div className="text-sm text-label-dark">Net {product.weight}</div>
            </div>
            <AddToCartButton product={product} />
          </div>
        </Reveal>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <Reveal className="text-center">
            <span className="eyebrow text-rust">More from this harvest</span>
            <h2 className="mt-3 font-serif text-4xl text-ink">
              Complete the collection
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 pt-6 sm:grid-cols-2 xl:grid-cols-3">
            {related.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
                <ProductCard product={p} index={i} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
