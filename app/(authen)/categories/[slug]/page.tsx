import type { Article } from "@/types/article";
import ArticleGrid from "@/components/article/ArticleGrid";
import Titre from "@/components/typography/Titre";
import SousTitre from "@/components/typography/SousTitre";
import Badge from "@/components/typography/Badge";

const categoriesArticles: Record<string, Article[]> = {
  defense: [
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
  ],
  economie: [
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
  ],
  diplomatie: [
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
};

const categoryLabels: Record<string, string> = {
  defense: "Défense",
  economie: "Économie",
  diplomatie: "Diplomatie",
  strategie: "Stratégie",
  securite: "Sécurité",
  ressources: "Ressources",
  environnement: "Environnement",
};

interface CategorieSlugPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategorieSlugPage({ params }: CategorieSlugPageProps) {
  const { slug } = await params;
  const articles = categoriesArticles[slug] ?? [];
  const categoryName = categoryLabels[slug] ?? slug;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-10">
        <div className="mb-3">
          <Badge label="Catégorie" variant="accent" />
        </div>
        <Titre as="h1">{categoryName}</Titre>
        <SousTitre className="mt-3">
          {articles.length} article{articles.length > 1 ? "s" : ""} dans cette catégorie.
        </SousTitre>
      </div>
      {articles.length > 0 ? (
        <ArticleGrid articles={articles} />
      ) : (
        <p className="font-[family-name:var(--font-baskerville)] text-[var(--color-gris)]">
          Aucun article dans cette catégorie pour le moment.
        </p>
      )}
    </div>
  );
}
