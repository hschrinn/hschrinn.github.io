import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum und rechtliche Angaben gemäß § 5 TMG.",
};

export default function ImpressumPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        Impressum
      </h1>

      <div className="mt-10 space-y-8 text-[var(--foreground)]">
        <section>
          <h2 className="text-lg font-semibold">Angaben gemäß § 5 TMG</h2>
          <div className="mt-3 space-y-1 text-[var(--muted-foreground)]">
            <p>Holger Schrinner</p>
            <p>[Straße und Hausnummer]</p>
            <p>Reutlingen</p>
            <p>Deutschland</p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold">Kontakt</h2>
          <div className="mt-3 space-y-1 text-[var(--muted-foreground)]">
            <p>E-Mail: info@holger-schrinner.de</p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold">
            Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
          </h2>
          <div className="mt-3 space-y-1 text-[var(--muted-foreground)]">
            <p>Holger Schrinner</p>
            <p>[Straße und Hausnummer]</p>
            <p>Reutlingen</p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold">Haftungsausschluss</h2>

          <h3 className="mt-4 font-medium">Haftung für Inhalte</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            Die Inhalte meiner Seiten wurden mit größter Sorgfalt erstellt. Für
            die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann ich
            jedoch keine Gewähr übernehmen. Als Diensteanbieter bin ich gemäß § 7
            Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen
            Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG bin ich als
            Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
            gespeicherte fremde Informationen zu überwachen oder nach Umständen zu
            forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
          </p>

          <h3 className="mt-4 font-medium">Haftung für Links</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            Mein Angebot enthält Links zu externen Webseiten Dritter, auf deren
            Inhalte ich keinen Einfluss habe. Deshalb kann ich für diese fremden
            Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten
            Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten
            verantwortlich.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">Urheberrecht</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen
            Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung,
            Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der
            Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des
            jeweiligen Autors bzw. Erstellers.
          </p>
        </section>
      </div>
    </div>
  );
}
