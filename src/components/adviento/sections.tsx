import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import es from "@/i18n/es";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/primitives";
import { ClueShowcase } from "./clue-showcase";
import {
  CALENDAR,
  CLOSING,
  FAQ,
  FOLDERS,
  FOOTER,
  HERO,
  NAV,
  PRICE,
  PRICING,
  STRIPE_URL,
} from "./content";

/* One page width and one pair of margins for every section. */
const WRAP = "mx-auto w-full max-w-[1440px] px-4 sm:px-6";

/* --------------------------------- Button ---------------------------------- */

function BuyButton({
  children,
  tone = "burgundy",
  className,
}: {
  children: ReactNode;
  /** burgundy on paper, lantern on the dark desk */
  tone?: "burgundy" | "lantern";
  className?: string;
}) {
  return (
    <a
      href={STRIPE_URL}
      className={cn(
        "inline-flex h-14 items-center justify-center px-7 text-center font-display text-base font-extrabold uppercase tracking-wide transition-[background-color,transform] duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        tone === "burgundy"
          ? "bg-burgundy text-vellum hover:bg-sepia"
          : "bg-lantern text-sepia hover:bg-vellum",
        className
      )}
    >
      {children}
    </a>
  );
}

/* --------------------------------- Header ---------------------------------- */

export function AdvientoHeader() {
  return (
    <header className="sticky top-0 z-50 bg-walnut">
      <div className={cn(WRAP, "flex h-16 items-center justify-between gap-4")}>
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/logo-white-trim.png"
            alt=""
            width={1162}
            height={1225}
            sizes="48px"
            className="h-9 w-auto"
            priority
          />
          <span className="font-display text-[13px] font-black leading-[1.15] tracking-[0.06em] text-vellum sm:text-[15px]">
            COLMENA
            <br className="sm:hidden" /> EXPERIENCE
          </span>
        </Link>

        <nav aria-label="Secciones" className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-parchment transition-colors duration-300 hover:text-lantern"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <BuyButton tone="lantern" className="h-11 px-4 text-sm sm:px-5">
          Comprar<span className="hidden sm:inline">&nbsp;· {PRICE}</span>
        </BuyButton>
      </div>
    </header>
  );
}

/* ---------------------------------- Hero ----------------------------------- */

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-[1440px] px-3 pb-3 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2 lg:gap-3">
      <div className="relative h-[36svh] min-h-[240px] overflow-hidden lg:order-2 lg:h-auto">
        <Image
          src="/adviento/escritorio.webp"
          alt={HERO.imageAlt}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="lum-drift object-cover object-[42%_50%]"
        />
      </div>

      {/* The case file cover */}
      <div className="lum-deckle relative z-10 -mt-6 flex flex-col justify-between gap-10 bg-parchment p-5 pt-8 text-sepia sm:p-10 lg:order-1 lg:mt-0 xl:p-14">
        <div>
          <h1 className="font-display text-[10.5vw] font-black uppercase leading-[0.92] tracking-[-0.025em] text-burgundy sm:text-[2.75rem] lg:text-[5.2vw] 2xl:text-[4.75rem]">
            Calendario
            <br className="sm:hidden lg:block" /> de Adviento
          </h1>
          <p className="lum-stamp mt-6 text-[17px] text-burgundy sm:text-xl">{HERO.stamp}</p>
          <p className="mt-6 max-w-[22ch] font-display text-2xl font-extrabold leading-[1.15] tracking-tight sm:max-w-none sm:text-[1.75rem]">
            {HERO.statement}
          </p>
          <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed">{HERO.body}</p>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <BuyButton className="w-full sm:w-auto">{HERO.cta}</BuyButton>
            <p className="flex items-baseline gap-3">
              <span className="font-display text-[2.5rem] font-black leading-none tracking-tight">
                {PRICE}
              </span>
              <span className="text-[15px] font-medium">{HERO.perDay}</span>
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-1 text-[15px] font-medium">
            {HERO.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Showcase --------------------------------- */

export function Showcase() {
  return (
    <section id="que-recibes" className="bg-bark py-20 lg:py-28">
      <div className={WRAP}>
        <ClueShowcase />
      </div>
    </section>
  );
}

/* -------------------------------- Calendar --------------------------------- */

const TILE_TONES = ["bg-parchment", "bg-vellum", "bg-kraft"];

export function Calendar() {
  const middle = Array.from({ length: 22 }, (_, i) => i + 2);

  return (
    <section id="como-funciona" className="py-24 lg:py-40">
      <div className={cn(WRAP, "grid gap-x-10 gap-y-12 lg:grid-cols-12")}>
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="lum-h2 text-vellum">{CALENDAR.title}</h2>
          </Reveal>
          <div className="mt-8 space-y-6 lg:mt-12">
            {CALENDAR.points.map((point, i) => (
              <Reveal key={point} delay={0.08 * (i + 1)} y={20}>
                <p className="max-w-[40ch] text-lg leading-relaxed text-parchment">{point}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* The calendar itself: 24 days, then the accusation */}
        <ol className="grid grid-cols-4 gap-1.5 text-sepia sm:grid-cols-6 sm:gap-2 lg:col-span-7">
          <li className="col-span-2">
            <Reveal y={16} className="flex h-full items-start gap-3 bg-burgundy p-3 text-vellum sm:p-4">
              <span className="lum-day">1</span>
              <span className="text-[15px] font-semibold leading-tight sm:text-lg">
                {CALENDAR.first}
              </span>
            </Reveal>
          </li>
          {middle.map((day, i) => (
            <li key={day}>
              <Reveal
                y={16}
                delay={0.02 * (i + 1)}
                className={cn("aspect-square p-3 sm:p-4", TILE_TONES[(day * 7) % 3])}
              >
                <span className="lum-day">{day}</span>
              </Reveal>
            </li>
          ))}
          <li className="col-span-2">
            <Reveal
              y={16}
              delay={0.46}
              className="flex aspect-[2/1] h-full w-full items-start gap-3 bg-burgundy p-3 text-vellum sm:p-4"
            >
              <span className="lum-day">24</span>
              <span className="text-[15px] font-semibold leading-tight sm:text-lg">
                {CALENDAR.last}
              </span>
            </Reveal>
          </li>
          <li className="col-span-2 sm:col-span-4">
            <Reveal
              y={16}
              delay={0.5}
              className="flex h-full items-end bg-lantern p-3 sm:p-4"
            >
              <span className="max-w-[16ch] font-display text-lg font-extrabold leading-tight tracking-tight sm:max-w-none sm:text-2xl">
                {CALENDAR.after}
              </span>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------- Folders --------------------------------- */

const FOLDER_TONES = [
  { sheet: "bg-parchment text-sepia", tabA: "0%", tabB: "34%" },
  { sheet: "bg-kraft text-sepia", tabA: "33%", tabB: "67%" },
  { sheet: "bg-vellum text-sepia", tabA: "66%", tabB: "100%" },
];

export function Folders() {
  return (
    <section className="pb-24 lg:pb-40">
      <div className={WRAP}>
        <Reveal>
          <h2 className="lum-h2 text-vellum lg:text-[5vw] 2xl:text-[4.5rem]">{FOLDERS.title}</h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-10 w-full max-w-[1440px] px-3 lg:mt-12">
        {FOLDERS.sheets.map((sheet, i) => {
          const tone = FOLDER_TONES[i];
          return (
            <article
              key={sheet.name}
              className={cn("lum-folder -mt-2 first:mt-0 lg:mt-0", tone.sheet)}
              style={
                { "--i": i, "--tab-a": tone.tabA, "--tab-b": tone.tabB } as CSSProperties
              }
            >
              <div className="grid h-full gap-x-10 pt-[22px] lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
                <h3 className="flex min-h-[72px] items-center px-5 py-4 font-display text-[1.4rem] font-black uppercase leading-[1.05] tracking-tight sm:px-8 sm:text-3xl lg:col-span-12 lg:px-10 lg:text-[2.4rem]">
                  {sheet.name}
                </h3>
                <div className="relative aspect-[4/3] overflow-hidden lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:aspect-auto">
                  <Image
                    src={sheet.image}
                    alt={sheet.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="max-w-[42ch] px-5 pb-12 pt-6 text-lg leading-relaxed sm:px-8 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:max-w-[34ch] lg:self-end lg:px-10 lg:pb-12 lg:text-2xl lg:leading-normal">
                  {sheet.body}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* --------------------------------- Pricing --------------------------------- */

export function Pricing() {
  return (
    <section id="precio" className="bg-burgundy py-24 text-vellum lg:py-36">
      <div className={WRAP}>
        <Reveal className="text-center">
          <h2 className="lum-h2">{PRICING.title}</h2>
          <p className="mx-auto mt-5 max-w-[40ch] text-lg leading-relaxed sm:text-xl">
            {PRICING.body}
          </p>
        </Reveal>

        {/* The ticket */}
        <Reveal delay={0.12} className="mt-12 lg:mt-16">
          <div className="relative mx-auto grid max-w-[1040px] bg-parchment text-sepia lg:grid-cols-[7fr_3fr]">
            <div className="flex flex-col justify-between gap-10 p-6 sm:p-10">
              <h3 className="max-w-[12ch] font-display text-[9.5vw] font-black uppercase leading-[0.95] tracking-[-0.02em] sm:text-5xl lg:text-[3.5rem]">
                {PRICING.product}
              </h3>
              <ul className="grid gap-x-8 gap-y-2 text-[17px] font-medium leading-snug sm:grid-cols-2">
                {PRICING.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="relative flex flex-col items-center justify-center gap-3 border-t-[6px] border-dotted border-burgundy p-6 text-center sm:p-10 lg:border-l-[6px] lg:border-t-0">
              {/* Notches where the stub tears off */}
              <span
                aria-hidden="true"
                className="absolute -left-3.5 -top-[17px] h-7 w-7 rounded-full bg-burgundy lg:-left-[17px] lg:-top-3.5"
              />
              <span
                aria-hidden="true"
                className="absolute -right-3.5 -top-[17px] h-7 w-7 rounded-full bg-burgundy lg:-bottom-3.5 lg:-left-[17px] lg:right-auto lg:top-auto"
              />
              <p className="font-display text-[16vw] font-black leading-none tracking-[-0.03em] text-burgundy sm:text-7xl lg:text-[4.25rem]">
                {PRICE}
              </p>
              <p className="text-[17px] font-semibold">{PRICING.perDay}</p>
              <BuyButton className="mt-4 w-full px-4">{PRICING.cta}</BuyButton>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------- FAQ ----------------------------------- */

export function Faq() {
  return (
    <section id="dudas" className="bg-vellum text-sepia">
      <div className={cn(WRAP, "grid gap-x-10 gap-y-14 pb-24 lg:grid-cols-12 lg:pb-0")}>
        <div className="relative order-first lg:order-last lg:col-span-5 lg:col-start-8 lg:mb-24 lg:-mt-10 lg:self-start">
          <Reveal>
            <Image
              src="/adviento/cartel.webp"
              alt={FAQ.posterAlt}
              width={1086}
              height={1448}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-auto w-full"
            />
          </Reveal>
          <Reveal
            delay={0.15}
            className="absolute -bottom-10 -left-10 hidden w-1/3 lg:block"
          >
            <Image
              src="/adviento/rueda.webp"
              alt={FAQ.wheelAlt}
              width={390}
              height={390}
              sizes="(min-width: 1024px) 14vw, 38vw"
              className="h-auto w-full"
            />
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:py-32">
          <Reveal>
            <h2 className="lum-h2">{FAQ.title}</h2>
            <p className="mt-5 text-lg leading-relaxed sm:text-xl">{FAQ.body}</p>
          </Reveal>

          <div className="lum-faq mt-10 space-y-7">
            {FAQ.items.map((item, i) => (
              <Reveal key={item.q} delay={0.04 * i} y={16}>
                <details name="dudas" open={i === 0}>
                  <summary className="flex min-h-11 items-start justify-between gap-6 font-display text-xl font-extrabold leading-snug tracking-tight">
                    {item.q}
                  </summary>
                  <p className="mt-2 max-w-[56ch] text-[17px] leading-relaxed">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
            <BuyButton className="w-full sm:w-auto">
              {HERO.cta} · {PRICE}
            </BuyButton>
            <a
              href={`mailto:${FOOTER.email}?subject=${encodeURIComponent("Calendario de Adviento Luminia")}`}
              className="text-[17px] font-semibold underline decoration-2 underline-offset-4 transition-colors duration-300 hover:text-burgundy"
            >
              {FAQ.contact}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Closing --------------------------------- */

export function Closing() {
  return (
    <section className="overflow-hidden">
      <div
        className={cn(
          WRAP,
          "grid gap-x-10 gap-y-12 pt-24 lg:min-h-[76svh] lg:grid-cols-12 lg:pt-36"
        )}
      >
        <Reveal className="lg:col-span-4 lg:self-end lg:pb-16">
          <p className="max-w-[26ch] text-xl leading-relaxed text-parchment sm:text-2xl">
            {CLOSING.aside}
          </p>
        </Reveal>

        {/* The reply card, cropped by the edge of the desk */}
        <Reveal className="lg:col-span-7 lg:col-start-6 lg:self-end">
          <div className="mx-auto -mb-10 w-[94%] rotate-1 bg-vellum p-7 pb-20 text-center text-sepia sm:p-12 sm:pb-28 lg:-mb-[60px] lg:w-full lg:rotate-2">
            <h2 className="lum-h2 text-burgundy lg:text-[3.4vw] 2xl:text-[3.1rem]">
              {CLOSING.title}
            </h2>
            <p className="mt-5 text-lg font-medium sm:text-xl">{CLOSING.body}</p>
            <BuyButton className="mt-8 w-full">Comprar · {PRICE}</BuyButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- Footer ---------------------------------- */

export function AdvientoFooter() {
  const links = [
    { label: FOOTER.email, href: `mailto:${FOOTER.email}` },
    { label: FOOTER.phone, href: FOOTER.phoneHref },
    { label: "Instagram", href: FOOTER.instagram, external: true },
  ];

  return (
    <footer className="relative z-10 bg-bark pt-20 lg:pt-28">
      <div className="mx-auto w-full max-w-[1200px] px-3 sm:px-6">
        {/* The back of the postcard */}
        <div className="lum-scallop relative bg-parchment px-6 pb-8 pt-16 text-sepia sm:px-12 sm:pt-20">
          <div className="absolute right-6 top-16 w-16 bg-vellum p-1.5 sm:right-12 sm:top-20 sm:w-[88px]">
            <Image
              src="/adviento/sello-pueblo.webp"
              alt={FOOTER.stampAlt}
              width={450}
              height={600}
              sizes="88px"
              className="h-auto w-full"
            />
          </div>
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <Image
                src="/logo-trim.png"
                alt="Colmena Experience"
                width={979}
                height={971}
                sizes="72px"
                className="h-14 w-auto"
              />
              <p className="mt-6 max-w-[16ch] font-display text-2xl font-black leading-[1.05] tracking-tight sm:text-[2rem]">
                {FOOTER.signoff}
              </p>
              <p className="mt-5 max-w-[40ch] text-base leading-relaxed">{FOOTER.body}</p>
            </div>

            <div className="md:pt-2">
              <ul className="space-y-3 text-[17px] font-medium sm:text-lg md:pr-28">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
                      className="underline-offset-4 transition-colors duration-300 hover:text-burgundy hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    href="/"
                    className="underline-offset-4 transition-colors duration-300 hover:text-burgundy hover:underline"
                  >
                    colmena-experience.com
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-14 text-center text-[13px]">{es.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
