import Image from "next/image";
import Link from "next/link";
import { getProductBySlug, products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Icon, { type IconName } from "@/components/icons/Icon";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import ScrollHint from "@/components/ScrollHint";

const harvestRow: {
  icon: IconName;
  name: string;
  note: string;
  color: string;
  height: number;
}[] = [
  { icon: "almond", name: "Almonds", note: "MAMRA", color: "#2f2013", height: 130 },
  { icon: "walnut", name: "Walnuts", note: "KAGZI", color: "#2f2013", height: 130 },
  { icon: "apricot", name: "Apricots", note: "SUN-DRIED", color: "#2f2013", height: 130 },
  { icon: "fig", name: "Figs", note: "ANJEER", color: "#2f2013", height: 130 },
  { icon: "berry", name: "Berries", note: "MULBERRY", color: "#8f3a24", height: 118 },
  { icon: "saffron", name: "Saffron", note: "MONGRA", color: "#8f3a24", height: 130 },
  { icon: "honey", name: "Honey", note: "RAW", color: "#d98a2b", height: 130 },
];

const collectionRows: {
  slug: string;
  image: string;
  imageLeft: boolean;
  bg: string;
  imgHeight: number;
}[] = [
  { slug: "almonds", image: "/images/illustrations/almonds.png", imageLeft: true, bg: "#f2e8d2", imgHeight: 250 },
  { slug: "black-forest-honey", image: "/images/illustrations/honey.png", imageLeft: true, bg: "#efe2c8", imgHeight: 300 },
  { slug: "dried-chilli", image: "/images/illustrations/chilli.png", imageLeft: false, bg: "#efe2c8", imgHeight: 300 },
  { slug: "red-chilli-powder", image: "/images/illustrations/red-chilli-powder.png", imageLeft: true, bg: "#f2e8d2", imgHeight: 280 },
  { slug: "dried-apricots", image: "/images/illustrations/apricot.png", imageLeft: false, bg: "#efe2c8", imgHeight: 280 },
  { slug: "dried-blueberries", image: "/images/illustrations/berry.png", imageLeft: true, bg: "#f2e8d2", imgHeight: 300 },
  { slug: "acacia-honey", image: "/images/illustrations/honey.png", imageLeft: false, bg: "#efe2c8", imgHeight: 300 },
  { slug: "dried-cranberries", image: "/images/illustrations/berry.png", imageLeft: true, bg: "#efe2c8", imgHeight: 300 },
];

export default function Home() {
  return (
    <div style={{ overflowX: "hidden" }}>
      {/* ===================== HERO ===================== */}
      <section
        id="hero"
        className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center"
        style={{ background: "#d8c7a0" }}
      >
        <Reveal
          direction="none"
          className="absolute inset-x-0 top-8 hidden items-center justify-between px-8 text-xs tracking-[0.34em] uppercase sm:flex"
        >
          <span style={{ color: "#6b543b" }}>Kashmir · Est. Srinagar</span>
          <span style={{ color: "#6b543b" }}>Dry Fruits &amp; Saffron</span>
        </Reveal>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <Parallax speed={0.12} className="absolute" style={{ top: -40, left: -60 }}>
            <Icon name="chinar" className="opacity-10" style={{ width: 260, color: "#6e6b3e", transform: "rotate(-14deg)" }} />
          </Parallax>
          <Parallax speed={-0.1} className="absolute" style={{ bottom: -60, right: -60 }}>
            <Icon name="chinar" className="opacity-10" style={{ width: 300, color: "#6e6b3e", transform: "rotate(168deg)" }} />
          </Parallax>
          <Parallax speed={0.08} className="absolute animate-float-slow" style={{ top: "22%", right: "8%" }}>
            <Image src="/images/marks/mark-ochre.png" alt="" width={70} height={70} className="opacity-[0.18]" />
          </Parallax>
          <Parallax speed={-0.06} className="absolute animate-float-slow" style={{ bottom: "18%", left: "9%", animationDelay: "1.5s" }}>
            <Image src="/images/marks/mark-rust.png" alt="" width={56} height={56} className="opacity-[0.15]" />
          </Parallax>
        </div>

        <Reveal delay={0} className="relative mb-1" style={{ filter: "drop-shadow(0 14px 24px rgba(59,42,26,0.16))" }}>
          <Image
            src="/images/brand-mark.png"
            alt="Tul Kul chinar leaf, walnut & saffron mark"
            width={236}
            height={236}
            className="h-auto w-[160px] sm:w-[236px]"
            priority
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="font-serif text-sm uppercase sm:text-base" style={{ letterSpacing: "0.5em", color: "#8f3a24" }}>
            The Chinar Valley
          </div>
        </Reveal>
        <Reveal delay={220}>
          <h1
            className="mt-2 font-serif font-semibold leading-[0.9] text-[72px] sm:text-[104px]"
            style={{ letterSpacing: "0.04em", color: "#2f2013" }}
          >
            TUL KUL
          </h1>
        </Reveal>
        <Reveal delay={340}>
          <div className="my-5 h-[1.5px] w-[140px] origin-center sm:w-[180px]" style={{ background: "#8f3a24", opacity: 0.6 }} />
        </Reveal>
        <Reveal delay={420}>
          <p className="max-w-xl font-serif text-lg italic sm:text-xl" style={{ color: "#4a3421" }}>
            Hand-picked almonds, walnuts, apricots, figs, berries, saffron &amp;
            honey from the orchards of Kashmir.
          </p>
        </Reveal>

        <Reveal delay={520}>
          <Link
            href="/products"
            className="mt-9 inline-block rounded-full px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(143,58,36,0.35)] hover:opacity-95"
            style={{ background: "#8f3a24" }}
          >
            Shop the Harvest
          </Link>
        </Reveal>

        <ScrollHint targetId="roots" />
      </section>

      {/* ===================== STORY / OUR ROOTS ===================== */}
      <section id="roots" className="relative px-6 py-24 sm:px-[8vw] sm:py-28" style={{ background: "#2f2013", color: "#efe2c8" }}>
        <div className="mx-auto grid max-w-[1100px] items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-[72px]">
          <div>
            <Reveal direction="left">
              <div className="eyebrow mb-5" style={{ color: "#d98a2b" }}>
                Our Roots
              </div>
              <h2 className="font-serif text-4xl leading-[1.05] sm:text-5xl" style={{ fontWeight: 500 }}>
                Tul Kul — the whole harvest, from one valley.
              </h2>
            </Reveal>
            <Reveal direction="left" delay={120}>
              <p className="mt-6 font-serif text-xl leading-[1.55] sm:text-[22px]" style={{ color: "#e4d5b7" }}>
                The chinar — <em>booni</em> in Kashmiri — is the great plane
                tree whose five-fingered leaf turns crimson each autumn over
                the valley. <em>Tul-kul</em> means <em>all of it, the whole</em>
                : the entire harvest of Kashmir, gathered under one name.
              </p>
            </Reveal>
            <Reveal direction="left" delay={220}>
              <p className="mt-5 max-w-[520px] text-[15.5px] leading-[1.85]" style={{ color: "#c9b58e" }}>
                Everything we pack is 100% from Kashmir and nothing else —
                almonds, walnuts, apricots, berries, chillies, saffron and raw
                honey, all grown, dried and gathered in the valley. Natural,
                unbleached, unrushed: picked by hand, sun-dried the old way,
                and sealed with nothing added.
              </p>
            </Reveal>
          </div>
          <Reveal direction="right" delay={180} className="relative flex min-h-[280px] items-center justify-center sm:min-h-[320px]">
            <Image
              src="/images/kashmir-outline.png"
              alt="Kashmir"
              width={330}
              height={330}
              className="absolute w-[240px] sm:w-[330px]"
              style={{
                opacity: 0.55,
                filter:
                  "brightness(0) saturate(100%) invert(46%) sepia(53%) saturate(647%) hue-rotate(342deg)",
              }}
            />
            <Image
              src="/images/illustrations/chinar-leaf.png"
              alt="Chinar leaf"
              width={280}
              height={280}
              className="relative w-[200px] sm:w-[280px]"
              style={{
                filter:
                  "brightness(0) saturate(100%) invert(88%) sepia(18%) saturate(360%) hue-rotate(2deg) brightness(1.03) drop-shadow(0 10px 20px rgba(0,0,0,0.4))",
              }}
            />
          </Reveal>
        </div>
      </section>

      {/* ===================== HARVEST ===================== */}
      <section className="border-t px-6 py-20 sm:px-[8vw]" style={{ background: "#e9dcc3", borderColor: "rgba(47,32,19,0.12)" }}>
        <div className="mx-auto max-w-[1180px]">
          <Reveal className="mb-14 text-center">
            <div className="eyebrow mb-3" style={{ color: "#8f3a24" }}>
              The Harvest
            </div>
            <h2 className="font-serif text-4xl sm:text-[46px]" style={{ color: "#2f2013", fontWeight: 500 }}>
              Seven from the valley
            </h2>
          </Reveal>
          <div className="grid grid-cols-3 items-end gap-6 sm:grid-cols-4 lg:grid-cols-7 lg:gap-[18px]">
            {harvestRow.map((item, i) => (
              <Reveal key={item.name} delay={i * 70} className="flex flex-col items-center gap-4">
                <div className="group cursor-default">
                  <Icon
                    name={item.icon}
                    className="w-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-110"
                    style={{ height: item.height * 0.75, color: item.color }}
                  />
                </div>
                <div className="text-center">
                  <div className="font-serif text-lg sm:text-xl" style={{ color: "#2f2013" }}>
                    {item.name}
                  </div>
                  <div className="text-[10px] tracking-[0.24em]" style={{ color: "#8a7150" }}>
                    {item.note}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== COLLECTION ===================== */}
      <section className="px-6 py-24 sm:px-[8vw] sm:py-28" style={{ background: "#d8c7a0" }}>
        <div className="mx-auto max-w-[1180px]">
          <Reveal className="mb-14 text-center">
            <div className="eyebrow mb-3" style={{ color: "#8f3a24" }}>
              The Collection
            </div>
            <h2 className="font-serif text-4xl sm:text-[52px]" style={{ color: "#2f2013", fontWeight: 500 }}>
              Everything from the valley
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] font-serif text-lg italic sm:text-xl" style={{ color: "#4a3421" }}>
              Hand-drawn, one illustration to a product — honey, chillies,
              apricots, berries and more.
            </p>
          </Reveal>

          <div className="flex flex-col gap-6">
            {collectionRows.map((row) => {
              const product = getProductBySlug(row.slug);
              if (!product) return null;
              const imagePanel = (
                <div className="group flex min-h-[240px] items-center justify-center overflow-hidden p-6 sm:min-h-[340px] sm:p-8">
                  <Image
                    src={row.image}
                    alt={product.name}
                    width={400}
                    height={row.imgHeight}
                    className="h-auto w-auto max-w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    style={{ maxHeight: row.imgHeight }}
                  />
                </div>
              );
              const textPanel = (
                <div className="px-2 py-3 sm:px-2">
                  <div className="mb-3 text-[11px] tracking-[0.34em] uppercase" style={{ color: "#8f3a24" }}>
                    {product.eyebrow}
                  </div>
                  <h3 className="font-serif text-4xl leading-none sm:text-[48px]" style={{ color: "#2f2013", fontWeight: 500 }}>
                    {product.name}
                  </h3>
                  <div className="mt-3 font-serif text-lg italic sm:text-[19px]" style={{ color: "#7a5a34" }}>
                    {product.tagline}
                  </div>
                  <p className="mt-4 max-w-[440px] text-[15px] leading-[1.85]" style={{ color: "#5a4632" }}>
                    {product.description}
                  </p>
                  <Link
                    href={`/products/${product.category}/${product.slug}`}
                    className="signature mt-6 w-fit"
                  >
                    <span className="text-[11px] tracking-[0.28em]" style={{ color: "#8a7150" }}>
                      TUL KUL · KASHMIR
                    </span>
                  </Link>
                </div>
              );
              return (
                <Reveal
                  key={row.slug}
                  direction={row.imageLeft ? "left" : "right"}
                  className="grid grid-cols-1 items-center gap-8 rounded-lg p-6 sm:p-10 lg:grid-cols-2 lg:gap-12"
                  style={{ background: row.bg }}
                >
                  {row.imageLeft ? (
                    <>
                      {imagePanel}
                      {textPanel}
                    </>
                  ) : (
                    <>
                      <div className="order-2 lg:order-1">{textPanel}</div>
                      <div className="order-1 lg:order-2">{imagePanel}</div>
                    </>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== OUR COMPANY ===================== */}
      <section
        className="px-6 py-24 sm:px-[8vw] sm:py-28"
        style={{ background: "linear-gradient(160deg,#d9c4a1,#c6ac84 55%,#b89c76)" }}
      >
        <div className="mx-auto grid max-w-[1080px] items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-[72px]">
          <Reveal direction="left" className="flex justify-center">
            <div className="relative h-[380px] w-[280px] transition-transform duration-500 hover:-translate-y-2 sm:h-[500px] sm:w-[360px]">
              <div
                className="absolute left-0 right-0 top-0 z-10 h-[40px] rounded-t-2xl sm:h-[52px]"
                style={{
                  background:
                    "repeating-linear-gradient(90deg, rgba(60,40,20,0.16) 0 2px, rgba(255,255,255,0.08) 2px 8px), linear-gradient(180deg,#cbab80,#c1a173)",
                  boxShadow:
                    "inset 0 -7px 9px -5px rgba(47,32,19,0.45), inset 0 2px 3px rgba(255,255,255,0.25)",
                }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 overflow-hidden rounded-b-xl rounded-t-lg"
                style={{
                  top: 32,
                  background:
                    "linear-gradient(100deg, rgba(47,32,19,0.20) 0%, rgba(255,255,255,0.12) 20%, rgba(47,32,19,0.02) 48%, rgba(255,255,255,0.07) 74%, rgba(47,32,19,0.22) 100%), linear-gradient(180deg,#c8a679,#bd9a6b 60%,#b58f60)",
                  boxShadow:
                    "0 42px 70px rgba(47,32,19,0.42), inset 0 3px 5px rgba(255,255,255,0.14), inset 0 -14px 22px rgba(47,32,19,0.16)",
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-10">
                  <Image
                    src="/images/logo-badge-transparent.png"
                    alt="Tul Kul — 100% Pure Kashmiri"
                    width={272}
                    height={272}
                    className="h-auto w-[190px] sm:w-[272px]"
                    style={{ mixBlendMode: "multiply" }}
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={120}>
            <div className="eyebrow mb-4" style={{ color: "#5a3b22" }}>
              Our Company
            </div>
            <h2 className="font-serif text-4xl leading-[1.04] sm:text-5xl" style={{ color: "#2f2013", fontWeight: 500 }}>
              One valley, one mark.
            </h2>
            <p className="mt-5 font-serif text-lg leading-[1.55] sm:text-xl" style={{ color: "#3b2a1a" }}>
              Tul Kul is a small Kashmiri house packing the whole of the
              valley&rsquo;s harvest under a single name — nuts, berries,
              chillies, saffron and honey, nothing brought in from outside.
            </p>
            <p className="mt-4 max-w-[460px] text-[15px] leading-[1.85]" style={{ color: "#5a4632" }}>
              Our logo — the chinar leaf with walnut and almond, ringed by{" "}
              <em>100% Pure Kashmiri</em> — is our seal. It sits on every
              pouch, tin and jar, printed in one walnut-brown ink.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===================== OUR PRODUCTS ===================== */}
      <section className="px-6 py-24 sm:px-[8vw] sm:py-32" style={{ background: "#c9b590" }}>
        <div className="mx-auto max-w-[1180px]">
          <Reveal>
            <div className="eyebrow mb-3" style={{ color: "#2f2013" }}>
              05 — Our Products
            </div>
            <h2 className="font-serif text-4xl sm:text-[46px]" style={{ color: "#2f2013", fontWeight: 500 }}>
              Our products
            </h2>
            <p className="mt-2 font-serif text-lg italic sm:text-xl" style={{ color: "#4a3421" }}>
              Everything from the valley — from 100 g to a pack, saffron by the
              gram.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 pt-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.slice(0, 9).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 90}>
                <ProductCard product={p} index={i} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 text-center">
            <Link
              href="/products"
              className="inline-block rounded-full px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(143,58,36,0.35)] hover:opacity-95"
              style={{ background: "#8f3a24" }}
            >
              View the full harvest
            </Link>
          </Reveal>

          <Reveal
            className="mt-20 text-center font-serif text-xl italic sm:text-[22px]"
            style={{ color: "#2f2013" }}
          >
            Tul Kul — the whole of the harvest.
          </Reveal>
        </div>
      </section>
    </div>
  );
}
