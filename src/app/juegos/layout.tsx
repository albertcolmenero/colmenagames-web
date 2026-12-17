import es from "@/i18n/es";
import { LocaleProvider } from "@/i18n/context";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

// Printable games: the B2B site's own header and footer around every page.
// Texts are Spanish only, like the blog.
export default function JuegosLayout({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider copy={es} locale="es">
      <Header linkPrefix="/" />
      {children}
      <Footer linkPrefix="/" />
    </LocaleProvider>
  );
}
