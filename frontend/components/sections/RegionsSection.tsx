import Link from "next/link";
import Titre from "@/components/typography/Titre";

interface Region {
  nom: string;
  slug: string;
  emoji: string;
  nbArticles: number;
}

interface RegionsSectionProps {
  regions: Region[];
}

const defaultRegions: Region[] = [
  { nom: "Afrique", slug: "afrique", emoji: "🌍", nbArticles: 24 },
  { nom: "Asie-Pacifique", slug: "asie-pacifique", emoji: "🌏", nbArticles: 31 },
  { nom: "Amériques", slug: "ameriques", emoji: "🌎", nbArticles: 18 },
  { nom: "Europe", slug: "europe", emoji: "🇪🇺", nbArticles: 42 },
  { nom: "Moyen-Orient", slug: "moyen-orient", emoji: "🕌", nbArticles: 27 },
];

export default function RegionsSection({ regions = defaultRegions }: RegionsSectionProps) {
  return (
    <section className="bg-[var(--color-sombre)] py-12 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <Titre as="h2" className="text-white">
            Explorer par région
          </Titre>
          <p className="mt-2 font-[family-name:var(--font-baskerville)] text-[var(--color-gris)]">
            Plongez dans l&apos;actualité géopolitique de chaque continent
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {regions.map((region) => (
            <Link key={region.slug} href={`/regions/${region.slug}`}>
              <div className="card bg-[#111] border border-[#222] text-center transition-all duration-300 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white cursor-pointer">
                <div className="card-body items-center p-6">
                  <span className="text-4xl">{region.emoji}</span>
                  <h3 className="font-[family-name:var(--font-dm)] text-sm font-bold uppercase tracking-wider text-white">
                    {region.nom}
                  </h3>
                  <span className="font-[family-name:var(--font-dm)] text-xs text-[var(--color-gris)]">
                    {region.nbArticles} articles
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
