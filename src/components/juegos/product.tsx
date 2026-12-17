"use client";

import { useState } from "react";
import {
  Calculator,
  Check,
  Clock,
  Eye,
  FileText,
  Flame,
  Layers,
  Lock,
  Mail,
  Megaphone,
  MessageCircle,
  PenLine,
  Plus,
  Search,
  ShoppingBag,
  Ticket,
  Trophy,
  Users,
  VenetianMask,
} from "lucide-react";
import type { ComponentType, FormEvent } from "react";
import { cn } from "@/lib/utils";
import { JUEGOS_PATH, PRODUCTO, formatPrice } from "@/lib/juegos.mjs";
import {
  Chip,
  Container,
  CTAButton,
  Eyebrow,
  Hexagon,
  Reveal,
} from "@/components/primitives";
import { GameCover, PackSection, Photo, StepsSection, Underlined } from "./shared";

type Icon = ComponentType<{ className?: string }>;

const STAT_ICONS: Record<Juego["stats"][number]["key"], Icon> = {
  players: Users,
  time: Clock,
  cards: Layers,
  format: FileText,
};

const STEP_ICONS: Record<string, Icon[]> = {
  "mision-infiltrados": [Users, Ticket, VenetianMask, Trophy],
  "modo-incognito": [Megaphone, PenLine, Eye, Calculator],
};

const VERSION_ICONS: Record<"standard" | "adult", Icon> = {
  standard: MessageCircle,
  adult: Flame,
};

const TRUST_ICONS: Icon[] = [Lock, Mail];

/* ----------------------------------- Hero ----------------------------------- */

function Hero({ juego }: { juego: Juego }) {
  return (
    <section className="relative overflow-hidden bg-cream pb-16 pt-28 sm:pb-20 sm:pt-32">
      <Hexagon className="pointer-events-none absolute -right-20 top-24 h-72 w-auto rotate-12 text-ember/10" />
      <Container className="relative">
        <nav
          aria-label="Ruta de navegación"
          className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cocoa"
        >
          <a
            href={JUEGOS_PATH}
            className="underline decoration-cocoa/30 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            {PRODUCTO.breadcrumb}
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-ink">
            {juego.name}
          </span>
        </nav>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5" y={20}>
            <GameCover
              juego={juego}
              className="aspect-[5/4] rounded-3xl border-[3px] border-ink shadow-2xl shadow-cocoa/30 sm:aspect-[16/10] lg:aspect-[4/5]"
            />
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1} y={20}>
            <Eyebrow className="text-cocoa">{PRODUCTO.eyebrow}</Eyebrow>
            <h1 className="mt-5 text-balance font-display text-[11vw] font-black uppercase leading-[1.05] tracking-tight text-ink sm:text-[2.75rem] md:text-6xl lg:text-[2.75rem] xl:text-5xl">
              {juego.name}
            </h1>
            <p className="mt-4 font-display text-xl font-black uppercase leading-snug tracking-tight text-cocoa sm:text-2xl">
              {juego.tagline}
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{juego.summary}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
              <p className="font-display text-5xl font-black leading-none tracking-tight text-ink">
                {formatPrice(juego.priceCents)}
              </p>
              <CTAButton href={juego.stripeUrl} icon={ShoppingBag} variant="dark" size="lg">
                {PRODUCTO.buy}
              </CTAButton>
            </div>

            <ul className="mt-6 flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cocoa sm:flex-row sm:gap-6">
              {PRODUCTO.trust.map((line, i) => {
                const TrustIcon = TRUST_ICONS[i] ?? Check;
                return (
                  <li key={line} className="flex items-center gap-2">
                    <TrustIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {line}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={20}>
          <dl className="mt-12 grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 lg:grid-cols-4">
            {juego.stats.map((stat, i) => {
              const StatIcon = STAT_ICONS[stat.key];
              return (
                <div
                  key={stat.key}
                  className={cn(
                    "flex flex-col-reverse items-center gap-1 px-4 py-6 text-center",
                    i % 2 === 1 && "border-l border-ink/5",
                    i > 1 && "border-t border-ink/5 lg:border-t-0",
                    i === 2 && "lg:border-l"
                  )}
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-graphite">
                    {stat.label}
                  </dt>
                  <dd className="flex flex-col items-center gap-2 font-display text-2xl font-black tracking-tight text-ink sm:text-3xl">
                    <StatIcon className="h-5 w-5 text-ember" aria-hidden="true" />
                    {stat.value}
                  </dd>
                </div>
              );
            })}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}

/* ----------------------------------- Story ---------------------------------- */

function Story({ juego }: { juego: Juego }) {
  const t = juego.story;
  return (
    <section className="bg-white py-24 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-last lg:order-first">
            <Photo image={t.image} />
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 className="mt-6 text-balance font-display text-4xl font-black uppercase leading-[1.1] tracking-tight sm:text-5xl">
              {t.title}
            </h2>
            <div className="mt-7 space-y-4 text-base leading-relaxed text-ink/75 sm:text-lg">
              {t.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="relative mt-8 overflow-hidden rounded-2xl bg-butter py-6 pl-8 pr-6 font-display text-lg font-black uppercase leading-snug tracking-tight sm:text-xl">
              <span className="absolute inset-y-0 left-0 w-1.5 bg-honey" aria-hidden="true" />
              {t.closing}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------- Taster ---------------------------------- */

/** Mission cards drawn like the printed ones: ink outline, honey labels. */
function MissionCards({ juego }: { juego: Juego }) {
  const preview = juego.preview;
  if (!preview) return null;
  const tilt = ["-rotate-2", "rotate-1", "-rotate-1"];
  return (
    <div className="mt-14 grid gap-6 sm:grid-cols-3 lg:gap-8">
      {preview.cards.map((card, i) => (
        <Reveal key={card.code} delay={i * 0.08} className="h-full">
          <article
            className={cn(
              "mx-auto flex h-full max-w-xs flex-col items-center gap-4 rounded-[28px] border-[3px] border-ink bg-white px-6 py-7 text-center shadow-lg shadow-ink/10 transition-transform duration-300 hover:rotate-0",
              tilt[i % tilt.length]
            )}
          >
            <p className="flex flex-col items-center font-display font-black uppercase italic leading-none">
              <span className="relative z-10 -mb-1 -rotate-2 bg-honey px-2 py-0.5 text-sm">
                {juego.cover.line1}
              </span>
              <span className="rounded bg-ink px-2.5 py-1.5 text-lg text-white">
                {juego.cover.line2}
              </span>
            </p>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
              {card.code}
            </p>
            <p className="grow font-display text-lg font-extrabold leading-snug tracking-tight text-ink">
              {card.text}
            </p>
            <p className="rounded-full bg-honey px-4 py-1.5 font-display text-sm font-black uppercase tracking-tight text-ink">
              {card.points}
            </p>
            <p className="font-mono text-[8px] uppercase tracking-[0.45em] text-ink/70">Colmena</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/** "Guess the search" taster. Rendered only when the real solution is set. */
function SearchSample({ sample }: { sample: NonNullable<Juego["sample"]> }) {
  const [guess, setGuess] = useState("");
  const [revealed, setRevealed] = useState(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setRevealed(true);
  };

  return (
    <div className="hex-texture mx-auto max-w-2xl rounded-3xl bg-ink p-5 text-white sm:p-8">
      <h3 className="font-display text-xl font-black uppercase tracking-tight sm:text-2xl">
        {sample.title}
      </h3>
      <form onSubmit={onSubmit} className="mt-5 rounded-2xl bg-white p-5 text-ink sm:p-7">
        <Search className="h-5 w-5 text-graphite" aria-hidden="true" />
        <p className="mt-2 text-center font-display text-2xl font-black tracking-tight sm:text-3xl">
          {sample.prompt}
        </p>
        <label className="mt-5 block">
          <span className="sr-only">{sample.placeholder}</span>
          <input
            type="text"
            value={guess}
            onChange={(event) => setGuess(event.target.value)}
            placeholder={sample.placeholder}
            readOnly={revealed}
            autoComplete="off"
            className="w-full rounded-xl border border-ink/10 bg-bone px-4 py-3 text-sm outline-none transition-all placeholder:text-ink/30 focus:border-transparent focus:ring-2 focus:ring-honey"
          />
        </label>
        {revealed ? (
          <p
            role="status"
            className="mt-4 rounded-xl bg-butter px-4 py-4 text-center"
          >
            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-cocoa">
              {sample.solutionLabel}
            </span>
            <span className="mt-1 block font-display text-xl font-black tracking-tight">
              {sample.solution}
            </span>
          </p>
        ) : (
          <CTAButton type="submit" variant="dark" className="mt-4 w-full">
            {sample.button}
          </CTAButton>
        )}
      </form>
      <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
        {sample.footer}
      </p>
    </div>
  );
}

function Versions({ versions }: { versions: NonNullable<Juego["versions"]> }) {
  return (
    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
      {versions.items.map((version, i) => {
        const VersionIcon = VERSION_ICONS[version.key];
        const dark = version.key === "adult";
        return (
          <Reveal key={version.key} delay={i * 0.08} className="h-full">
            <article
              className={cn(
                "flex h-full flex-col rounded-3xl p-8 sm:p-10",
                dark ? "hex-texture bg-ink text-white" : "bg-honey text-ink"
              )}
            >
              <VersionIcon
                className={cn("h-7 w-7", dark ? "text-honey" : "text-ink")}
                aria-hidden="true"
              />
              <p
                className={cn(
                  "mt-5 font-mono text-xs font-bold uppercase tracking-[0.25em]",
                  dark ? "text-honey" : "text-ink/70"
                )}
              >
                {version.name}
              </p>
              <h3 className="mt-2 font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
                {version.count}
              </h3>
              <p
                className={cn(
                  "mt-4 max-w-[42ch] text-base leading-relaxed",
                  dark ? "text-white/75" : "text-ink/80"
                )}
              >
                {version.desc}
              </p>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

/** What the game looks like before buying: mission cards, or the two decks. */
function Taster({ juego }: { juego: Juego }) {
  const block = juego.preview ?? juego.versions;
  if (!block) return null;
  const sample = juego.sample?.solution ? juego.sample : null;

  return (
    <section className="bg-bone py-24 sm:py-28">
      <Container>
        {sample && (
          <Reveal className="mb-24">
            <SearchSample sample={sample} />
          </Reveal>
        )}
        <Reveal>
          <Eyebrow>{block.eyebrow}</Eyebrow>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-black uppercase leading-[1.15] tracking-tight text-cocoa sm:text-5xl">
            {block.title}
          </h2>
        </Reveal>
        {juego.preview ? (
          <MissionCards juego={juego} />
        ) : juego.versions ? (
          <Versions versions={juego.versions} />
        ) : null}
      </Container>
    </section>
  );
}

/* --------------------------------- Includes --------------------------------- */

function Includes({ juego }: { juego: Juego }) {
  const t = juego.includes;
  const price = formatPrice(juego.priceCents);
  return (
    <section className="bg-fog py-24 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 className="mt-6 text-balance font-display text-3xl font-black uppercase leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem]">
              {t.title}
            </h2>
            <ul className="mt-8 space-y-3.5">
              {t.items.map((item) => (
                <li key={item} className="flex items-start gap-3.5 text-base text-ink sm:text-lg">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-honey">
                    <Check className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            {t.note && (
              <p className="mt-8 max-w-md text-sm leading-relaxed text-graphite sm:text-base">
                {t.note}
              </p>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <Photo image={t.image} natural />
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <div className="relative flex flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl bg-cream p-8 sm:p-12 lg:flex-row lg:items-center">
            <Hexagon className="absolute -bottom-14 -right-10 h-48 w-auto rotate-12 text-ember/15" />
            <div className="relative max-w-xl">
              <p className="font-display text-2xl font-black uppercase leading-tight tracking-tight text-ink sm:text-3xl">
                {juego.midCta.title}
              </p>
              {juego.midCta.text && (
                <p className="mt-3 text-base leading-relaxed text-ink/75 sm:text-lg">
                  {juego.midCta.text}
                </p>
              )}
            </div>
            <CTAButton
              href={juego.stripeUrl}
              icon={ShoppingBag}
              variant="dark"
              size="lg"
              className="relative shrink-0"
            >
              {juego.midCta.button} · {price}
            </CTAButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* --------------------------------- Ideal for -------------------------------- */

function IdealFor({ juego }: { juego: Juego }) {
  const t = juego.idealFor;
  return (
    <section className="bg-white py-24 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 className="mt-6 text-balance font-display text-2xl font-black uppercase leading-[1.2] tracking-tight sm:text-3xl lg:text-4xl">
              {t.title}
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {t.chips.map((chip) => (
                <li key={chip}>
                  <Chip className="px-4 py-2 text-xs sm:text-[13px]">{chip}</Chip>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <Photo image={t.image} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------ FAQ ----------------------------------- */

function Faq({ juego }: { juego: Juego }) {
  return (
    <section id="preguntas-frecuentes" className="bg-bone py-24 sm:py-28">
      <Container>
        <div className="gap-12 lg:grid lg:grid-cols-12">
          <Reveal className="self-start lg:sticky lg:top-28 lg:col-span-4">
            <Eyebrow>{PRODUCTO.faqEyebrow}</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-black uppercase leading-[1.1] tracking-tight sm:text-5xl lg:text-[2.75rem]">
              {PRODUCTO.faqTitle}
            </h2>
          </Reveal>

          <div className="mt-10 space-y-3 lg:col-span-8 lg:mt-0">
            {juego.faq.map((item, i) => (
              <Reveal key={item.q} delay={i * 0.04} y={16}>
                <details
                  name={`faq-${juego.slug}`}
                  open={i === 0}
                  className="group rounded-2xl bg-white shadow-sm ring-1 ring-ink/5"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 rounded-2xl p-6 font-display text-lg font-extrabold leading-snug tracking-tight text-ink outline-none focus-visible:ring-2 focus-visible:ring-ember [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-cocoa transition-transform duration-300 group-open:rotate-45">
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="max-w-[64ch] px-6 pb-6 text-base leading-relaxed text-graphite">
                    {item.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------- Closing --------------------------------- */

function Closing({ juego }: { juego: Juego }) {
  const t = juego.closing;
  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-28">
      <Hexagon className="pointer-events-none absolute -left-16 -top-10 h-64 w-auto -rotate-12 text-ember/10" />
      <Hexagon className="pointer-events-none absolute -bottom-16 -right-12 h-72 w-auto rotate-12 text-ember/10" />
      <Container className="relative">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-balance font-display text-[9.5vw] font-black uppercase leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            <span className="block">{t.line1}</span>
            <span className="block">
              <Underlined>{t.line2}</Underlined>
            </span>
          </h2>
          <p className="mt-7 text-lg font-semibold text-ink/80 sm:text-xl">{t.text}</p>
          <CTAButton
            href={juego.stripeUrl}
            icon={ShoppingBag}
            variant="dark"
            size="lg"
            className="mt-9"
          >
            {PRODUCTO.buy} · {formatPrice(juego.priceCents)}
          </CTAButton>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-cocoa">
            {PRODUCTO.closingNote}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

/* ----------------------------------- Page ----------------------------------- */

export function ProductPage({ juego }: { juego: Juego }) {
  return (
    <main>
      <Hero juego={juego} />
      <Story juego={juego} />
      <StepsSection
        eyebrow={juego.steps.eyebrow}
        title={juego.steps.title}
        steps={juego.steps.items}
        icons={STEP_ICONS[juego.slug] ?? []}
      />
      <Taster juego={juego} />
      <Includes juego={juego} />
      <IdealFor juego={juego} />
      <Faq juego={juego} />
      <Closing juego={juego} />
      <PackSection current={juego.slug} className="bg-white" />
    </main>
  );
}
