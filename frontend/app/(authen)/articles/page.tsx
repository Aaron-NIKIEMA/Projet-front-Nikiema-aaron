import type { Article } from "@/types/article";
import ArticleGrid from "@/components/article/ArticleGrid";
import Titre from "@/components/typography/Titre";
import SousTitre from "@/components/typography/SousTitre";

const articlesMock: Article[] = [
  {
    id: "1",
    slug: "otan-europe-est",
    titre: "L'OTAN face à la recomposition des alliances en Europe de l'Est",
    extrait: "Alors que les équilibres diplomatiques s'effritent, l'Alliance atlantique doit repenser sa posture face à des acteurs régionaux de plus en plus assertifs.",
    contenu: "",
    imageUrl: "/images/otan.jpg",
    categorie: "Défense",
    region: "Europe",
    auteur: { id: "1", nom: "Chloé Martel" },
    datePublication: "2026-02-28",
    tempsLecture: 8,
    featured: true,

    statut: "publie",
  },
  {
    id: "2",
    slug: "chine-afrique-dette",
    titre: "La Chine et le piège de la dette en Afrique subsaharienne",
    extrait: "Pékin multiplie les prêts aux pays africains, mais à quel prix ? Analyse des mécanismes d'influence économique chinoise sur le continent.",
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
  {
    id: "5",
    slug: "inde-pacifique-quad",
    titre: "Indo-Pacifique : le Quad face aux ambitions chinoises",
    extrait: "États-Unis, Japon, Australie et Inde renforcent leur coopération pour contrer l'expansion de Pékin.",
    contenu: "",
    imageUrl: "/images/quad.jpg",
    categorie: "Stratégie",
    region: "Asie-Pacifique",
    auteur: { id: "5", nom: "Yuki Tanaka" },
    datePublication: "2026-02-20",
    tempsLecture: 9,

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
];

export default function ArticlesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-10">
        <Titre as="h1">Tous les articles</Titre>
        <SousTitre className="mt-3">
          Retrouvez l&apos;ensemble de nos analyses et décryptages géopolitiques.
        </SousTitre>
      </div>
      <ArticleGrid articles={articlesMock} />
    </div>
  );
}
