import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content">
        <section className="sec sec--canvas">
          <div className="container max-w-2xl">
            <div className="sec-kicker">Errore 404</div>
            <h1 className="text-4xl lg:text-5xl mb-4">Pagina non trovata.</h1>
            <p className="text-[#43494F] mb-8">
              L’indirizzo richiesto potrebbe essere cambiato o non essere più
              disponibile. Torna alla home o esplora le nostre sei linee
              prodotto.
            </p>
            <div className="flex flex-wrap gap-5 items-center">
              <Link href="/" className="btn-sz">
                <span>Torna alla Home →</span>
              </Link>
              <Link
                href="/contatti"
                className="mono text-xs uppercase tracking-wider text-[#161A1D] underline underline-offset-4"
              >
                Vai ai Contatti
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
