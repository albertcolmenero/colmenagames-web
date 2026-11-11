import { SITE_ORIGIN } from "@/lib/blog.mjs";
import { LocaleProvider } from "@/i18n/context";
import type { Copy, Locale } from "@/i18n/types";
import { Header } from "./header";
import { Hero } from "./hero";
import { Esencia } from "./esencia";
import { WhyColmena } from "./why-colmena";
import { Process } from "./process";
import { Experiences } from "./experiences";
import { Stories } from "./stories";
import { Team } from "./team";
import { Contact } from "./contact";
import { Footer } from "./footer";

// Next's metadata resolver rewrites a root canonical to the origin with no
// trailing slash. Both forms return 200, so the homepage tag is written here.
const HOME_URL = `${SITE_ORIGIN}/`;

export function Site({ copy, locale }: { copy: Copy; locale: Locale }) {
  return (
    <LocaleProvider copy={copy} locale={locale}>
      {locale === "es" ? <link rel="canonical" href={HOME_URL} /> : null}
      <link rel="alternate" hrefLang="es" href={HOME_URL} />
      <link rel="alternate" hrefLang="ca" href={`${SITE_ORIGIN}/ca`} />
      <link rel="alternate" hrefLang="en" href={`${SITE_ORIGIN}/en`} />
      <link rel="alternate" hrefLang="x-default" href={HOME_URL} />
      <main>
        <Header />
        <Hero />
        <Esencia />
        <WhyColmena />
        <Process />
        <Experiences />
        <Stories />
        <Team />
        <Contact />
        <Footer />
      </main>
    </LocaleProvider>
  );
}
