"use client";

import Image from "next/image";
import {
  Check,
  Dices,
  Fingerprint,
  Plus,
  Search,
  ShoppingBag,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PACK, formatPrice, juegoPath, packPricing } from "@/lib/juegos.mjs";
import {
  Container,
  CTAButton,
  Eyebrow,
  HexIcon,
  Reveal,
} from "@/components/primitives";

type Icon = ComponentType<{ className?: string }>;

/* ---------------------------------- Cover ---------------------------------- */

const COVER_ICONS: Record<string, Icon> = {
  "mision-infiltrados": Fingerprint,
  "modo-incognito": Search,
};

/**
 * The game's cover: a typographic tile in the brand's two tones.
 * Everything inside is sized in container units, so the same cover works as
 * a hero, a catalogue card or a thumbnail. The caller gives it a size
 * (a height or an aspect ratio) through className.
 */
export function GameCover({
  juego,
  showCaption = true,
  className,
}: {
  juego: Juego;
  showCaption?: boolean;
  className?: string;
}) {
  const honey = juego.tone === "honey";

  return (
    <div
      className={cn(
        "relative overflow-hidden [container-type:size]",
        honey ? "bg-honey text-ink" : "hex-texture bg-ink text-white",
        className
      )}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[5cqmin] p-[7cqmin] text-center">
        <HexIcon
          icon={COVER_ICONS[juego.slug] ?? Dices}
          variant="outline"
          className={cn("h-[23cqmin] w-[20.5cqmin]", honey ? "text-ink" : "text-honey")}
        />
        <p className="flex flex-col items-center gap-[3cqmin] font-display text-[10.5cqmin] font-black uppercase leading-none tracking-tight">
          <span>{juego.cover.line1}</span>
          <span
            className={cn(
              honey ? "rounded-[1.8cqmin] bg-ink px-[3cqmin] py-[2cqmin] text-honey" : "text-honey"
            )}
          >
            {juego.cover.line2}
          </span>
        </p>
        {showCaption && (
          <p
            className={cn(
              "max-w-[26ch] font-mono text-[max(9px,3.1cqmin)] uppercase tracking-[0.22em]",
              honey ? "text-ink/70" : "text-white/60"
            )}
          >
            {juego.cover.caption}
          </p>
        )}
      </div>
    </div>
  );
}

/** An ember rule under a phrase. Follows the text when the line wraps. */
export function Underlined({ children }: { children: ReactNode }) {
  return (
    <span className="bg-[linear-gradient(var(--color-ember),var(--color-ember))] bg-[length:100%_0.09em] bg-bottom bg-no-repeat pb-[0.1em] [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
      {children}
    </span>
  );
}

/* ---------------------------------- Steps ---------------------------------- */

/** Numbered steps on the dark honeycomb block, as on the homepage process. */
export function StepsSection({
  id,
  eyebrow,
  title,
  steps,
  icons,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  steps: JuegoStep[];
  icons: Icon[];
}) {
  return (
    <section
      id={id}
      className="hex-texture relative overflow-hidden bg-ink py-24 text-white sm:py-28"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow light className="justify-center">
            {eyebrow}
          </Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[1.15] tracking-tight sm:text-5xl">
            {title}
          </h2>
        </Reveal>

        <ol
          className={cn(
            "mt-16 flex flex-col gap-10 lg:grid lg:gap-8",
            steps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
          )}
        >
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.1}>
                <div className="relative flex items-start gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-10 left-[32px] top-[72px] border-l border-dashed border-honey/30 lg:hidden"
                    />
                  )}
                  <HexIcon
                    icon={icons[i] ?? Dices}
                    variant="solid"
                    className="relative z-10 h-[72px] w-[65px] shrink-0"
                  />
                  <div className="min-w-0 pt-1 lg:pt-0">
                    <p className="font-mono text-xs tracking-[0.3em] text-ember lg:mt-6">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-black uppercase tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-mist/75 lg:mx-auto">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------------------------------- Photo ---------------------------------- */

/**
 * A photograph in a rounded frame: 4/5 when portrait, 4/3 when landscape.
 * `natural` keeps the picture's own proportions (product shots, uncropped).
 */
export function Photo({
  image,
  natural = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className,
}: {
  image: JuegoImage;
  natural?: boolean;
  sizes?: string;
  className?: string;
}) {
  const portrait = image.height > image.width;
  return (
    <div
      style={natural ? { aspectRatio: `${image.width} / ${image.height}` } : undefined}
      className={cn(
        "relative overflow-hidden rounded-3xl bg-fog ring-1 ring-ink/5",
        !natural && (portrait ? "aspect-[4/5]" : "aspect-[4/3]"),
        className
      )}
    >
      <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

/* ----------------------------------- Pack ----------------------------------- */

/** The two-game pack. `current` is the slug of the page it is shown on. */
export function PackSection({
  current,
  className,
}: {
  current?: string;
  className?: string;
}) {
  const { juegos, fullCents, priceCents, savingCents } = packPricing();

  return (
    <section id="pack" className={cn("py-24 sm:py-28", className)}>
      <Container>
        <Reveal>
          <div className="grid overflow-hidden rounded-3xl bg-ink text-white ring-1 ring-ink/10 lg:grid-cols-2">
            {/* The two covers */}
            <div className="hex-texture flex flex-col items-center justify-center gap-7 bg-coal px-6 py-12 sm:px-10 lg:py-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-honey">
                {PACK.eyebrow}
              </p>
              <div className="flex w-full max-w-md items-center justify-center gap-3 sm:gap-4">
                {juegos.map((juego, i) => (
                  <div key={juego.slug} className="contents">
                    {i > 0 && (
                      <Plus className="h-6 w-6 shrink-0 text-honey" aria-hidden="true" />
                    )}
                    <GameCover
                      juego={juego}
                      showCaption={false}
                      className={cn(
                        "aspect-[3/4] w-full max-w-[190px] rounded-2xl shadow-xl shadow-black/40",
                        juego.tone === "ink" && "ring-1 ring-white/15",
                        i % 2 === 0 ? "-rotate-3" : "rotate-3"
                      )}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* The offer */}
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
              <h2 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
                {PACK.name}
              </h2>
              <p className="mt-3 font-display text-lg font-black uppercase leading-snug tracking-tight text-honey sm:text-xl">
                {PACK.claim}
              </p>
              <p className="mt-5 leading-relaxed text-white/75">{PACK.description}</p>

              <ul className="mt-7 border-t border-white/10">
                {juegos.map((juego) => (
                  <li
                    key={juego.slug}
                    className="flex items-center justify-between gap-4 border-b border-white/10 py-3.5"
                  >
                    <span className="flex items-center gap-3 text-sm font-semibold sm:text-base">
                      <Check className="h-4 w-4 shrink-0 text-honey" aria-hidden="true" />
                      {juego.slug === current ? (
                        juego.name
                      ) : (
                        <a
                          href={juegoPath(juego.slug)}
                          className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-honey hover:decoration-honey"
                        >
                          {juego.name}
                        </a>
                      )}
                    </span>
                    <span className="font-mono text-sm text-white/50">
                      {formatPrice(juego.priceCents)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
                <div>
                  <p className="font-mono text-sm text-white/45 line-through">
                    {formatPrice(fullCents)}
                  </p>
                  <p className="font-display text-5xl font-black leading-none tracking-tight">
                    {formatPrice(priceCents)}
                  </p>
                  <p className="mt-3 inline-flex rounded-full bg-honey px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                    {PACK.savingLabel} {formatPrice(savingCents)}
                  </p>
                </div>
                <CTAButton href={PACK.stripeUrl} icon={ShoppingBag} variant="gold" size="lg" className="hover:bg-white hover:text-ink">
                  {PACK.button}
                </CTAButton>
              </div>
              <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                {PACK.note}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
