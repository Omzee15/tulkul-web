import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="bg-ink text-dark-para">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-[8vw] md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <Image
              src="/images/brand-mark.png"
              alt="Tul Kul"
              width={40}
              height={40}
              className="h-9 w-9 object-contain"
              style={{ filter: "brightness(0) saturate(100%) invert(88%) sepia(18%) saturate(360%) hue-rotate(2deg) brightness(1.03)" }}
            />
            <span className="font-serif text-xl tracking-wide text-dark-heading">
              TUL KUL
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-dark-muted">
            The whole harvest, from one valley. Everything we pack is 100%
            from Kashmir — almonds, walnuts, apricots, berries, chillies,
            saffron and raw honey, grown, dried and packed in the valley.
          </p>
        </div>

        <div>
          <h3 className="eyebrow text-ochre">Shop</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`} className="nav-link inline-block transition-colors hover:text-ochre">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-ochre">Tul Kul</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/about" className="nav-link inline-block transition-colors hover:text-ochre">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/contact" className="nav-link inline-block transition-colors hover:text-ochre">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/cart" className="nav-link inline-block transition-colors hover:text-ochre">
                Cart
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#4a3421] px-6 py-5 text-center text-xs tracking-[0.2em] text-dark-muted sm:px-[8vw]">
        Kashmir · Est. Srinagar — © {new Date().getFullYear()} Tul Kul. All
        rights reserved.
      </div>
    </footer>
  );
}
