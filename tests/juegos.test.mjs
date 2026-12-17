// Printable games catalogue: prices, pack maths, Stripe links and paths.
// Guards the data the three /juegos pages render. No network.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  CATALOGO,
  JUEGOS,
  PACK,
  formatPrice,
  getJuego,
  juegoPath,
  juegosPaths,
  packPricing,
  priceValue,
} from "../src/lib/juegos.mjs";

describe("prices", () => {
  it("formats euro cents the Spanish way", () => {
    assert.equal(formatPrice(1290), "12,90 €");
    assert.equal(formatPrice(990), "9,90 €");
    assert.equal(formatPrice(1705), "17,05 €");
    assert.equal(formatPrice(2000), "20,00 €");
  });

  it("gives schema.org a dotted decimal", () => {
    assert.equal(priceValue(1290), "12.90");
    assert.equal(priceValue(990), "9.90");
  });

  it("matches the prices the team published", () => {
    assert.equal(getJuego("mision-infiltrados").priceCents, 1290);
    assert.equal(getJuego("modo-incognito").priceCents, 990);
    assert.equal(PACK.priceCents, 1790);
  });
});

describe("pack", () => {
  it("adds up its games and the saving", () => {
    const pack = packPricing();
    assert.deepEqual(
      pack.juegos.map((juego) => juego.slug),
      ["mision-infiltrados", "modo-incognito"]
    );
    assert.equal(pack.fullCents, 2280);
    assert.equal(pack.savingCents, 490);
    assert.equal(formatPrice(pack.savingCents), "4,90 €");
  });

  it("is cheaper than buying the games one by one", () => {
    const pack = packPricing();
    assert.ok(pack.priceCents < pack.fullCents);
  });

  it("returns the same result on every call", () => {
    assert.deepEqual(packPricing(), packPricing());
  });
});

describe("catalogue data", () => {
  it("has unique, URL-safe slugs", () => {
    const slugs = JUEGOS.map((juego) => juego.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("sends each buy button to its own Stripe payment link", () => {
    const links = [...JUEGOS.map((juego) => juego.stripeUrl), PACK.stripeUrl];
    for (const link of links) assert.match(link, /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/);
    assert.equal(new Set(links).size, links.length);
    assert.equal(
      getJuego("mision-infiltrados").stripeUrl,
      "https://buy.stripe.com/7sY8wO61Ib2EaKV22X8AE07"
    );
    assert.equal(
      getJuego("modo-incognito").stripeUrl,
      "https://buy.stripe.com/8x200iahY9YAcT30YT8AE08"
    );
    assert.equal(PACK.stripeUrl, "https://buy.stripe.com/28E8wO61I8UwdX7ePJ8AE09");
  });

  it("fills every comparison row for every game", () => {
    for (const juego of JUEGOS) {
      for (const row of CATALOGO.compare.rows) {
        assert.ok(juego.compare[row.key], `${juego.slug} lacks ${row.key}`);
      }
    }
  });

  it("gives every game the sections its page renders", () => {
    for (const juego of JUEGOS) {
      assert.equal(juego.stats.length, 4);
      assert.equal(juego.steps.items.length, 4);
      assert.ok(juego.faq.length > 0);
      assert.ok(juego.includes.items.length > 0);
      assert.ok(juego.preview || juego.versions, `${juego.slug} has no taster`);
      assert.ok(juego.meta.description.includes(formatPrice(juego.priceCents)));
    }
  });

  it("lists the section's public paths for the sitemap", () => {
    assert.deepEqual(juegosPaths(), [
      "/juegos",
      "/juegos/mision-infiltrados",
      "/juegos/modo-incognito",
    ]);
    assert.equal(juegoPath("x"), "/juegos/x");
  });

  it("returns undefined for a game that does not exist", () => {
    assert.equal(getJuego("no-existe"), undefined);
  });
});
