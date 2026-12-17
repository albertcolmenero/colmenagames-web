"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Mail, Printer, ShoppingBag } from "lucide-react";
import { CATALOGO, JUEGOS, formatPrice, juegoPath } from "@/lib/juegos.mjs";
import {
  Chip,
  Container,
  CTAButton,
  Eyebrow,
  Hexagon,
  Reveal,
} from "@/components/primitives";
import { GameCover, PackSection, Photo, StepsSection, Underlined } from "./shared";

const EASE = [0.22, 1, 0.36, 1] as const;

function Hero() {
  const t = CATALOGO.hero;
  return (
    <section className="relative overflow-hidden bg-cream pb-20 pt-32 sm:pb-24 sm:pt-40">
      <Hexagon className="pointer-events-none absolute -left-24 top-28 h-72 w-auto -rotate-12 text-ember/10" />
      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <Eyebrow className="text-cocoa">{t.eyebrow}</Eyebrow>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
              className="mt-6 text-balance font-display text-[12vw] font-black uppercase leading-[1.08] tracking-tight text-ink sm:text-[2.75rem] md:text-[3.5rem] lg:text-[2.6rem] xl:text-5xl"
            >
              <span className="block">{t.h1line1}</span>
              <span className="block">
                <Underlined>{t.h1line2}</Underlined>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
            >
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75 sm:text-xl">
                {t.subtitle}
              </p>
              <p className="mt-3 text-lg font-bold text-ink sm:text-xl">{t.lead}</p>

              <div className="mt-9">
                <CTAButton href="#juegos" icon={ArrowDown} variant="dark" size="lg">
                  {t.cta}
                </CTAButton>
              </div>

              <ul className="mt-10 flex flex-col gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cocoa sm:flex-row sm:items-center sm:gap-0 sm:text-xs">
                {t.stats.map((stat, i) => (
                  <li key={stat} className="flex items-center">
                    {i > 0 && (
                      <span
                        aria-hidden="true"
                        className="mx-5 hidden h-4 w-px bg-cocoa/30 sm:block"
                      />
                    )}
                    {stat}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* The collection, fanned like a hand of cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="mx-auto flex max-w-md items-center justify-center lg:max-w-none">
              {JUEGOS.map((juego, i) => (
                <a
                  key={juego.slug}
                  href={juegoPath(juego.slug)}
                  aria-label={juego.name}
                  className={
                    i % 2 === 0
                      ? "relative z-10 w-[50%] -rotate-6 transition-transform duration-500 hover:-translate-y-2 hover:-rotate-3"
                      : "relative -ml-[2%] mt-16 w-[50%] rotate-6 transition-transform duration-500 hover:-translate-y-2 hover:rotate-3"
                  }
                >
                  <GameCover
                    juego={juego}
                    showCaption={false}
                    className="aspect-[3/4] rounded-3xl border-[3px] border-ink shadow-2xl shadow-cocoa/30"
                  />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function Grid() {
  const t = CATALOGO.grid;
  return (
    <section id="juegos" className="bg-bone py-24 sm:py-28">
      <Container>
        <Reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-black uppercase leading-[1.15] tracking-tight text-cocoa sm:text-5xl">
            {t.title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-graphite sm:text-lg">
            {t.intro}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
          {JUEGOS.map((juego, i) => (
            <Reveal key={juego.slug} delay={i * 0.08} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink/10">
                <div className="relative">
                  <GameCover juego={juego} className="h-64 sm:h-80" />
                  <span
                    className={
                      juego.tone === "honey"
                        ? "absolute left-5 top-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60"
                        : "absolute left-5 top-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60"
                    }
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="border-b border-ink/5 bg-fog px-6 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-graphite sm:px-7">
                  {juego.category}
                </p>

                <div className="flex grow flex-col p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-black uppercase leading-tight tracking-tight text-ink sm:text-3xl">
                    <a
                      href={juegoPath(juego.slug)}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {juego.name}
                    </a>
                  </h3>
                  <p className="mt-2 grow text-base leading-relaxed text-graphite sm:text-lg">
                    {juego.cardTagline}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {juego.facts.map((fact) => (
                      <li key={fact}>
                        <Chip>{fact}</Chip>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ink/5 pt-6">
                    <p className="font-display text-4xl font-black leading-none tracking-tight text-ink">
                      {formatPrice(juego.priceCents)}
                    </p>
                    <CTAButton
                      href={juegoPath(juego.slug)}
                      icon={ArrowRight}
                      variant="dark"
                      className="relative z-10"
                    >
                      {t.cta}
                    </CTAButton>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Story() {
  const t = CATALOGO.story;
  return (
    <section className="bg-white py-24 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 className="mt-6 text-balance font-display text-3xl font-black uppercase leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem]">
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
          <Reveal delay={0.1}>
            <Photo image={t.image} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Compare() {
  const t = CATALOGO.compare;
  return (
    <section className="bg-fog py-24 sm:py-28">
      <Container>
        <Reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-6 font-display text-4xl font-black uppercase leading-[1.15] tracking-tight sm:text-5xl">
            {t.title}
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5">
            <table className="w-full table-fixed border-collapse text-left">
              <thead>
                <tr>
                  <td className="w-[30%] p-3 sm:w-[26%] sm:p-6" />
                  {JUEGOS.map((juego) => (
                    <th key={juego.slug} scope="col" className="p-3 align-bottom sm:p-6">
                      <a
                        href={juegoPath(juego.slug)}
                        className="font-display text-sm font-black uppercase leading-tight tracking-tight text-ink transition-colors hover:text-ember sm:text-xl"
                      >
                        {juego.name}
                      </a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.rows.map((row) => (
                  <tr key={row.key} className="border-t border-ink/5">
                    <th
                      scope="row"
                      className="p-3 align-top font-mono text-[10px] font-normal uppercase tracking-[0.12em] text-graphite sm:p-6 sm:text-[11px] sm:tracking-[0.16em]"
                    >
                      {row.label}
                    </th>
                    {JUEGOS.map((juego) => (
                      <td
                        key={juego.slug}
                        className="p-3 align-top text-sm font-semibold leading-snug text-ink sm:p-6 sm:text-base sm:leading-relaxed"
                      >
                        {juego.compare[row.key] ?? "—"}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-ink/5 bg-butter">
                  <th
                    scope="row"
                    className="p-3 align-middle font-mono text-[10px] font-normal uppercase tracking-[0.12em] text-cocoa sm:p-6 sm:text-[11px] sm:tracking-[0.16em]"
                  >
                    {t.priceLabel}
                  </th>
                  {JUEGOS.map((juego) => (
                    <td key={juego.slug} className="p-3 align-middle sm:p-6">
                      <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        <span className="font-display text-xl font-black tracking-tight sm:text-2xl">
                          {formatPrice(juego.priceCents)}
                        </span>
                        <a
                          href={juegoPath(juego.slug)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ember decoration-2 underline-offset-4 transition-colors hover:text-ember"
                        >
                          {CATALOGO.grid.cta}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Catalogue() {
  return (
    <main>
      <Hero />
      <Grid />
      <StepsSection
        eyebrow={CATALOGO.steps.eyebrow}
        title={CATALOGO.steps.title}
        steps={CATALOGO.steps.items}
        icons={[ShoppingBag, Mail, Printer]}
      />
      <Story />
      <Compare />
      <PackSection className="bg-bone" />
    </main>
  );
}
