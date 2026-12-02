import type { Article } from "@/types/article";
import ArticleGrid from "@/components/article/ArticleGrid";
import Titre from "@/components/typography/Titre";
import SousTitre from "@/components/typography/SousTitre";
import Badge from "@/components/typography/Badge";

const regionArticles: Record<string, Article[]> = {
  europe: [
    {
      id: "1",
      slug: "otan-europe-est",
      titre: "L'OTAN face à la recomposition des alliances en Europe de l'Est",
      extrait: "Alors que les équilibres diplomatiques s'effritent, l'Alliance atlantique doit repenser sa posture.",
      contenu: "",
      imageUrl: "/images/otan.jpg",
      categorie: "Défense",
      region: "Europe",
      auteur: { id: "1", nom: "Chloé Martel" },
      datePublication: "2026-02-28",
      tempsLecture: 8,

      statut: "publie",
    },
    {
      id: "7",
      slug: "ue-defense-autonomie",
      titre: "L'Union européenne vers une autonomie stratégique ?",
      extrait: "Face aux incertitudes transatlantiques, Bruxelles accélère la construction d'une défense européenne commune.",
      contenu: "",
      imageUrl: "/images/ue-defense.jpg",
      categorie: "Défense",
      region: "Europe",
      auteur: { id: "1", nom: "Chloé Martel" },
      datePublication: "2026-02-16",
      tempsLecture: 8,

      statut: "publie",
    },
    {
      id: "8",
      slug: "arctique-ressources-tensions",
      titre: "Arctique : la nouvelle frontière des tensions internationales",
      extrait: "La fonte des glaces ouvre de nouvelles routes maritimes et rend accessibles d'immenses réserves.",
      contenu: "",
      imageUrl: "/images/arctique.jpg",
      categorie: "Environnement",
      region: "Europe",
      auteur: { id: "3", nom: "Sophie Leclerc" },
      datePublication: "2026-02-14",
      tempsLecture: 7,

      statut: "publie",
    },
  ],
  afrique: [
    {
      id: "2",
      slug: "chine-afrique-dette",
      titre: "La Chine et le piège de la dette en Afrique subsaharienne",
      extrait: "Pékin multiplie les prêts aux pays africains, mais à quel prix ?",
      contenu: "",
      imageUrl: "/images/chine-afrique.jpg",
      categorie: "Économie",
      region: "Afrique",
      auteur: { id: "2", nom: "Ibrahim Diallo" },
      datePublication: "2026-02-26",
      tempsLecture: 6,

      statut: "publie",
    },
    {
      id: "6",
      slug: "sahel-securite-migration",
      titre: "Sahel : entre crise sécuritaire et flux migratoires",
      extrait: "La déstabilisation du Sahel provoque des mouvements de population massifs.",
      contenu: "",
      imageUrl: "/images/sahel.jpg",
      categorie: "Sécurité",
      region: "Afrique",
      auteur: { id: "2", nom: "Ibrahim Diallo" },
      datePublication: "2026-02-18",
      tempsLecture: 5,

      statut: "publie",
    },
  ],
  "moyen-orient": [
    {
      id: "3",
      slug: "iran-nucleaire-negociations",
      titre: "Iran : les négociations nucléaires dans l'impasse",
      extrait: "Le programme nucléaire iranien continue de polariser la communauté internationale.",
      contenu: "",
      imageUrl: "/images/iran.jpg",
      categorie: "Diplomatie",
      region: "Moyen-Orient",
      auteur: { id: "3", nom: "Sophie Leclerc" },
      datePublication: "2026-02-24",
      tempsLecture: 10,

      statut: "publie",
    },
  ],
  ameriques: [
    {
      id: "4",
      slug: "amerique-latine-lithium",
      titre: "Le triangle du lithium : enjeu stratégique des Amériques",
      extrait: "Argentine, Bolivie, Chili : ces trois pays détiennent plus de 60% des réserves mondiales de lithium.",
      contenu: "",
      imageUrl: "/images/lithium.jpg",
      categorie: "Ressources",
      region: "Amériques",
      auteur: { id: "4", nom: "Carlos Mendoza" },
      datePublication: "2026-02-22",
      tempsLecture: 7,

      statut: "publie",
    },
  ],
  "asie-pacifique": [
    {
      id: "5",
      slug: "inde-pacifique-quad",
      titre: "Indo-Pacifique : le Quad face aux ambitions chinoises",
      extrait: "États-Unis, Japon, Australie et Inde renforcent leur coopération.",
      contenu: "",
      imageUrl: "/images/quad.jpg",
      categorie: "Stratégie",
      region: "Asie-Pacifique",
      auteur: { id: "5", nom: "Yuki Tanaka" },
      datePublication: "2026-02-20",
      tempsLecture: 9,

      statut: "publie",
    },
  ],
};

const regionLabels: Record<string, { nom: string; emoji: string; description: string }> = {
  europe: { nom: "Europe", emoji: "🇪🇺", description: "Analyses des dynamiques politiques et stratégiques du continent européen." },
  afrique: { nom: "Afrique", emoji: "🌍", description: "Décryptage des enjeux géopolitiques du continent africain." },
  "moyen-orient": { nom: "Moyen-Orient", emoji: "🕌", description: "Les tensions et recompositions au cœur du Moyen-Orient." },
  ameriques: { nom: "Amériques", emoji: "🌎", description: "De Washington à Buenos Aires, les enjeux du continent américain." },
  "asie-pacifique": { nom: "Asie-Pacifique", emoji: "🌏", description: "La zone indo-pacifique, épicentre des rivalités du XXIe siècle." },
};

interface RegionPageProps {
  params: Promise<{ region: string }>;
}

export default async function RegionPage({ params }: RegionPageProps) {
  const { region } = await params;
  const articles = regionArticles[region] ?? [];
  const regionInfo = regionLabels[region] ?? { nom: region, emoji: "🌐", description: "" };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-10">
        <div className="mb-3">
          <Badge label="Région" variant="outline" />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-4xl">{regionInfo.emoji}</span>
          <Titre as="h1">{regionInfo.nom}</Titre>
        </div>
        <SousTitre className="mt-3">{regionInfo.description}</SousTitre>
        <p className="mt-2 font-[family-name:var(--font-dm)] text-sm text-[var(--color-gris)]">
          {articles.length} article{articles.length > 1 ? "s" : ""}
        </p>
      </div>
      {articles.length > 0 ? (
        <ArticleGrid articles={articles} />
      ) : (
        <p className="font-[family-name:var(--font-baskerville)] text-[var(--color-gris)]">
          Aucun article pour cette région pour le moment.
        </p>
      )}
    </div>
  );
}
