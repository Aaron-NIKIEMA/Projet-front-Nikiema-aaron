import Titre from "@/components/typography/Titre";
import SousTitre from "@/components/typography/SousTitre";

export default function AproposPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <Titre as="h1" className="mb-6">
        À propos de GéoPolitica
      </Titre>
      <SousTitre className="mb-12">
        Un regard approfondi et indépendant sur les enjeux géopolitiques contemporains.
      </SousTitre>

      <div className="prose prose-lg max-w-none font-[family-name:var(--font-baskerville)] text-[var(--color-encre)]">
        <section className="mb-10">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--color-encre)]">
            Notre mission
          </h2>
          <p className="leading-relaxed text-[var(--color-gris)]">
            GéoPolitica est né de la conviction que la compréhension des dynamiques internationales
            est essentielle dans un monde de plus en plus interconnecté. Nous proposons des analyses
            rigoureuses, des décryptages approfondis et des perspectives originales sur les grands
            enjeux géopolitiques de notre temps.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--color-encre)]">
            Notre approche
          </h2>
          <p className="leading-relaxed text-[var(--color-gris)]">
            Fidèles à la tradition de la presse d&apos;analyse et de réflexion, nous privilégions la
            profondeur sur la rapidité, le contexte sur le sensationnel. Chaque article est le fruit
            d&apos;une recherche minutieuse et d&apos;une analyse nuancée des rapports de force internationaux.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--color-encre)]">
            Nos thématiques
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              { titre: "Défense & Stratégie", desc: "Alliances militaires, conflits armés, doctrines stratégiques" },
              { titre: "Diplomatie", desc: "Relations internationales, négociations, traités" },
              { titre: "Économie mondiale", desc: "Guerres commerciales, sanctions, ressources naturelles" },
              { titre: "Environnement", desc: "Géopolitique du climat, transitions énergétiques" },
            ].map((theme) => (
              <div
                key={theme.titre}
                className="rounded-lg border border-[var(--color-bordure)] p-4"
              >
                <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-[var(--color-encre)]">
                  {theme.titre}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-gris)]">{theme.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--color-encre)]">
            Contact
          </h2>
          <p className="leading-relaxed text-[var(--color-gris)]">
            Pour toute question, suggestion ou proposition de collaboration, n&apos;hésitez pas à nous
            contacter à{" "}
            <a href="mailto:contact@geopolitica.fr" className="text-[var(--color-accent)] hover:underline">
              contact@geopolitica.fr
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
