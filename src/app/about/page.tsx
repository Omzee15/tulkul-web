import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/icons/Icon";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Story — Tul Kul",
  description:
    "Tul Kul is a small Kashmiri house packing the whole of the valley's harvest under a single name.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Story */}
      <section className="relative px-6 py-24 sm:px-[8vw] sm:py-28" style={{ background: "#2f2013", color: "#efe2c8" }}>
        <div className="mx-auto grid max-w-[1100px] items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-[72px]">
          <div>
            <Reveal direction="left">
              <div className="eyebrow mb-5" style={{ color: "#d98a2b" }}>
                Our Roots
              </div>
              <h1 className="font-serif text-4xl leading-[1.05] sm:text-5xl" style={{ fontWeight: 500 }}>
                Tul Kul — the whole harvest, from one valley.
              </h1>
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

      {/* Values */}
      <section className="px-6 py-20 sm:px-[8vw]" style={{ background: "#e9dcc3" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 sm:grid-cols-3">
          {[
            {
              icon: "chinar" as const,
              color: "text-ink",
              title: "The chinar mark",
              body: "Our logo — the chinar leaf with walnut and almond, ringed by the promise of 100% pure Kashmiri.",
            },
            {
              icon: "honey" as const,
              color: "text-rust",
              title: "Nothing added",
              body: "Hand-picked, sun-dried and sealed with nothing added — one harvest, one jar at a time.",
            },
            {
              icon: "almond" as const,
              color: "text-ink",
              title: "Hand-drawn, by hand-picked",
              body: "One illustration to a product — honey, chillies, apricots, berries and more, just like the fruit itself.",
            },
          ].map((v, i) => (
            <Reveal key={v.title} delay={i * 120} className="text-center">
              <div className="group inline-block">
                <Icon
                  name={v.icon}
                  className={`mx-auto h-20 w-auto ${v.color} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-110`}
                />
              </div>
              <h3 className="mt-5 font-serif text-2xl text-ink">{v.title}</h3>
              <p className="mt-2 text-sm text-walnut-light">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Origin */}
      <section className="px-6 py-20 sm:px-[8vw]" style={{ background: "#d8c7a0" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal direction="left" className="relative mx-auto aspect-square w-full max-w-sm">
            <Image
              src="/images/kashmir-map.png"
              alt="Map of Kashmir"
              fill
              className="object-contain"
            />
          </Reveal>
          <Reveal direction="right" delay={120}>
            <span className="eyebrow text-rust">Kashmir · Est. Srinagar</span>
            <h2 className="mt-3 font-serif text-4xl text-ink">
              Booni — a whole harvest, gathered
            </h2>
            <p className="mt-5 max-w-md text-walnut leading-[1.85]">
              &ldquo;Tul-kul&rdquo; means &ldquo;pick and gather&rdquo; — the
              everyday act at the heart of what we do. Orchards on the valley
              floor, hives among the pine forest, and fields of saffron at
              first light: each harvest is gathered by hand and packed close
              to where it grows.
            </p>
            <Link
              href="/products"
              className="group mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium uppercase tracking-wider text-rust transition-colors hover:text-ochre"
            >
              Shop the harvest
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
