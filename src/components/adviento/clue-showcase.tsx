"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Clover,
  Eye,
  Hourglass,
  Leaf,
  Moon,
  Mountain,
  Play,
  Sparkle,
  Sun,
  Target,
  Waves,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CLUES, PRICE, SHOWCASE, STRIPE_URL, type ClueId } from "./content";

const HOLD_MS = 6000;

// The cipher on the riddle sheet, drawn with the symbols of the wooden wheel.
const CIPHER = [
  [Target, Waves, Mountain, Sparkle, Leaf, Sun, Clover, Hourglass, Eye, Moon],
  [Moon, Sparkle, Eye, Target, Leaf, Waves, Clover, Target, Sparkle, Sun],
];

// Fixed heights, so the waveform is identical on server and client.
const WAVE = [
  30, 52, 78, 44, 92, 60, 36, 70, 100, 64, 40, 84, 56, 32, 74, 96, 50, 38, 66, 88, 46, 28, 58,
  80, 42, 68, 34, 54,
];

function Exhibit({ id }: { id: ClueId }) {
  if (id === "documentos") {
    return (
      <div
        data-ui
        className="lum-deckle absolute left-[7cqw] top-[7cqw] w-[86cqw] -rotate-2 bg-vellum p-[5.5cqw] font-mono text-[clamp(11.5px,2.75cqw,19px)] leading-[1.6] text-sepia"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="font-display text-[1.25em] font-black tracking-[0.22em]">LUMINIA</p>
          <span className="lum-stamp text-[0.95em] text-burgundy">Confidencial</span>
        </div>
        <dl className="mt-[1.4em] grid grid-cols-[auto_1fr] gap-x-[1ch]">
          <dt className="font-bold">Asunto:</dt>
          <dd>Informe interno n.º 0427</dd>
          <dt className="font-bold">Fecha:</dt>
          <dd>03/12</dd>
          <dt className="font-bold">De:</dt>
          <dd>Intendencia</dd>
          <dt className="font-bold">Para:</dt>
          <dd>Equipo de investigación</dd>
        </dl>
        <p className="mt-[1.4em]">
          La última vez que se vio a la víctima fue en el salón principal, justo antes del
          apagón. No hay testigos directos, pero alguien dejó un objeto en la escena del crimen.
          <span className="hidden sm:inline">
            {" "}
            Puede que encontremos más respuestas en el archivo adjunto.
          </span>
        </p>
        <div className="mt-[1.6em] flex items-center justify-between">
          <span className="bg-sepia px-[0.8em] py-[0.3em] font-bold tracking-[0.12em] text-vellum">
            CASO LUMINIA
          </span>
          <span className="h-[3.4em] w-[3.4em] rounded-full bg-burgundy" aria-hidden="true" />
        </div>
      </div>
    );
  }

  if (id === "acertijos") {
    return (
      <div
        data-ui
        className="lum-deckle absolute left-[9cqw] top-1/2 w-[82cqw] -translate-y-1/2 rotate-1 bg-parchment p-[6.5cqw] font-mono text-[clamp(12px,3.1cqw,21px)] leading-[1.7] text-sepia"
      >
        <p>No todo lo que brilla es oro…</p>
        <p>y no todo lo que parece, es.</p>
        <p className="font-bold">Descifra el mensaje oculto.</p>
        <div className="mt-[2em] space-y-[1.2em]" aria-hidden="true">
          {CIPHER.map((row, r) => (
            <div key={r} className="grid grid-cols-10 gap-[1.2cqw]">
              {row.map((Icon, i) => (
                <Icon key={i} className="h-auto w-full" strokeWidth={2.2} />
              ))}
            </div>
          ))}
        </div>
        <p className="mt-[1.8em] text-[1.3em] font-bold tracking-[0.2em]" aria-hidden="true">
          ____ ___ __ __
        </p>
      </div>
    );
  }

  if (id === "visuales") {
    return (
      <div
        data-ui
        className="absolute left-[5cqw] top-1/2 w-[90cqw] -translate-y-1/2 rotate-2 bg-vellum p-[2.4cqw] pb-[9cqw]"
      >
        <div className="relative aspect-[8/5.6] overflow-hidden">
          <Image
            src="/adviento/mapa-luminia.webp"
            alt="Mapa antiguo de Luminia con una casa del pueblo rodeada en rojo"
            fill
            sizes="(min-width: 1024px) 44vw, 88vw"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute left-[41%] top-[52%] h-[26%] w-[16%] rounded-full border-[0.8cqw] border-[#c4261a]"
          />
          <p className="absolute right-[2.4cqw] top-[2.4cqw] bg-sepia px-[0.9em] py-[0.5em] font-mono text-[clamp(11.5px,2.2cqw,14px)] leading-[1.45] text-vellum">
            IMG_0427.JPG
            <br />
            41.7423° N
            <br />
            1.8369° E
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      data-ui
      className="absolute left-[8cqw] top-1/2 w-[84cqw] -translate-y-1/2 -rotate-1 bg-vellum p-[6cqw] text-sepia"
    >
      <div className="flex items-center gap-[4cqw]">
        <span
          className="flex h-[16cqw] w-[16cqw] flex-none items-center justify-center rounded-full bg-burgundy text-vellum"
          aria-hidden="true"
        >
          <Play className="h-[40%] w-[40%] translate-x-[6%]" fill="currentColor" />
        </span>
        <div
          className="lum-wave flex h-[18cqw] flex-1 items-center justify-between"
          aria-hidden="true"
        >
          {WAVE.map((h, i) => (
            <span
              key={i}
              className="w-[1.1cqw] rounded-full bg-sepia"
              style={{ height: `${h}%`, animationDelay: `${(i % 7) * -0.2}s` }}
            />
          ))}
        </div>
      </div>
      <p className="mt-[4cqw] font-mono text-[clamp(11.5px,2.5cqw,16px)]">
        Testimonio grabado · Caso Luminia
      </p>
    </div>
  );
}

export function ClueShowcase() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  // Slow crossfade between the four exhibits until the visitor picks one.
  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % CLUES.length);
    }, HOLD_MS);
    return () => window.clearInterval(timer);
  }, [auto]);

  const clue = CLUES[active];

  return (
    <div className="grid gap-x-10 gap-y-8 lg:min-h-[78svh] lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
      <div className="lg:col-start-2 lg:row-start-1">
        <h2 className="lum-h2 text-vellum">{SHOWCASE.title}</h2>
        <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-parchment">
          {SHOWCASE.body}
        </p>
      </div>

      {/* The plate: one exhibit at a time, on the desk */}
      <div className="@container relative aspect-square overflow-hidden bg-walnut lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
        {CLUES.map((c, i) => (
          <div
            key={c.id}
            id={`pista-${c.id}`}
            role="tabpanel"
            aria-label={c.tab}
            aria-hidden={i !== active}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1400ms] ease-in-out",
              i === active ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            <Exhibit id={c.id} />
          </div>
        ))}
      </div>

      <div className="flex flex-col justify-between gap-10 lg:col-start-2 lg:row-start-2">
        <div>
          <div
            role="tablist"
            aria-label="Tipos de pista"
            className="grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap sm:gap-x-7"
          >
            {CLUES.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls={`pista-${c.id}`}
                onClick={() => {
                  setActive(i);
                  setAuto(false);
                }}
                className={cn(
                  "py-2 text-left text-[17px] transition-colors duration-300 sm:text-lg",
                  i === active
                    ? "font-bold text-lantern"
                    : "text-[#d3a878] hover:text-vellum"
                )}
              >
                {c.tab}
              </button>
            ))}
          </div>

          <div className="mt-8 min-h-[8.5rem]" aria-live="polite">
            <h3 className="font-display text-[1.75rem] font-extrabold leading-tight tracking-tight text-vellum sm:text-4xl">
              {clue.title}
            </h3>
            <p className="mt-4 max-w-[34ch] text-[17px] leading-relaxed text-parchment">
              {clue.body}
            </p>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <a
            href={STRIPE_URL}
            className="flex h-[60px] items-center justify-center bg-lantern px-5 font-display text-base font-extrabold uppercase tracking-wide text-sepia transition-colors duration-300 hover:bg-vellum active:scale-[0.98] sm:h-[72px]"
          >
            Comprar · {PRICE}
          </a>
          <a
            href="#como-funciona"
            className="flex h-[60px] items-center justify-center bg-walnut px-5 font-display text-base font-extrabold uppercase tracking-wide text-parchment transition-colors duration-300 hover:text-lantern active:scale-[0.98] sm:h-[72px]"
          >
            {SHOWCASE.secondary}
          </a>
        </div>
      </div>
    </div>
  );
}
