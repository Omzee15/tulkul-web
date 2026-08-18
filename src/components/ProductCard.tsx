import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import Icon from "@/components/icons/Icon";

export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const dark = index % 2 === 1;
  const bg = dark ? "bg-ink" : "bg-tan";
  const accent = dark ? "#d98a2b" : "#8f3a24";
  const heading = dark ? "text-[#efe2c8]" : "text-ink";
  const sub = dark ? "text-[#c9b58e]" : "text-walnut-light";
  const meta = dark ? "text-[#a98f66]" : "text-label-dark";

  return (
    <Link
      href={`/products/${product.category}/${product.slug}`}
      className={`group flex flex-col overflow-hidden rounded-md ${bg} shadow-[0_20px_36px_rgba(47,32,19,0.28)] transition-transform hover:-translate-y-1`}
    >
      <div className="relative h-[170px] w-full overflow-hidden sm:h-[190px]">
        <Image
          src={product.photo}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div
        className="relative px-5 pb-7 pt-7 text-center"
        style={{ borderTop: `1.5px solid ${accent}` }}
      >
        <div
          className="absolute left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-[calc(100%+22px)] items-center justify-center rounded-full"
          style={{ background: dark ? "#2f2013" : "#e9dcc3", border: `1.5px solid ${accent}` }}
        >
          <Icon name="chinar" className={`h-7 w-auto ${dark ? "text-[#d98a2b]" : "text-rust"}`} />
        </div>
        <div
          className="text-[10px] tracking-[0.3em] uppercase"
          style={{ color: accent }}
        >
          Tul Kul · Kashmir
        </div>
        <div className={`mt-2 font-serif text-2xl leading-none ${heading}`}>
          {product.name}
        </div>
        <div className={`font-serif text-sm italic ${sub} mt-1.5`}>
          {product.tagline}
        </div>
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className={`text-[11px] tracking-[0.2em] ${meta}`}>
            {product.weight}
          </span>
          <span className={meta}>·</span>
          <span className="text-sm font-medium" style={{ color: accent }}>
            {formatPrice(product.price)}
          </span>
        </div>
      </div>
    </Link>
  );
}
