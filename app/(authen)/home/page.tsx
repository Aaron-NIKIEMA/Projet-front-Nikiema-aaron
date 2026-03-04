import type { Article } from "@/types/article";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedSection from "@/components/sections/FeaturedSection";
import LatestSection from "@/components/sections/LatestSection";
import RegionsSection from "@/components/sections/RegionsSection";
import NewsletterSection from "@/components/sections/NewsletterSection";

const articlesMock: Article[] = [
  {
    id: "1",
    slug: "otan-europe-est",
    titre: "L'OTAN face à la recomposition des alliances en Europe de l'Est",
    sousTitre: "Une nouvelle donne stratégique qui redessine les frontières de l'influence occidentale",
    extrait: "Alors que les équilibres diplomatiques s'effritent, l'Alliance atlantique doit repenser sa posture face à des acteurs régionaux de plus en plus assertifs. L'élargissement vers l'Est soulève des questions fondamentales sur la cohésion interne de l'OTAN.",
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
    extrait: "Le programme nucléaire iranien continue de polariser la communauté internationale. Retour sur les enjeux d'un dossier qui conditionne la stabilité régionale.",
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
    extrait: "Argentine, Bolivie, Chili : ces trois pays détiennent plus de 60% des réserves mondiales de lithium. Un atout géopolitique majeur à l'ère de la transition énergétique.",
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
    extrait: "États-Unis, Japon, Australie et Inde renforcent leur coopération pour contrer l'expansion de Pékin en mer de Chine méridionale.",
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
    extrait: "La déstabilisation du Sahel provoque des mouvements de population massifs, redessinant les dynamiques migratoires vers l'Europe et les pays côtiers africains.",
    contenu: "",
    imageUrl: "/images/sahel.jpg",
    categorie: "Sécurité",
    region: "Afrique",
    auteur: { id: "2", nom: "Ibrahim Diallo" },
    datePublication: "2026-02-18",
    tempsLecture: 5,

    statut: "publie",
  },
  {
    id: "7",
    slug: "ue-defense-autonomie",
    titre: "L'Union européenne vers une autonomie stratégique ?",
    extrait: "Face aux incertitudes transatlantiques, Bruxelles accélère la construction d'une défense européenne commune. Mais les divergences entre États membres persistent.",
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
    extrait: "La fonte des glaces ouvre de nouvelles routes maritimes et rend accessibles d'immenses réserves de ressources naturelles, attisant les convoitises des grandes puissances.",
    contenu: "",
    imageUrl: "/images/arctique.jpg",
    categorie: "Environnement",
    region: "Europe",
    auteur: { id: "3", nom: "Sophie Leclerc" },
    datePublication: "2026-02-14",
    tempsLecture: 7,

    statut: "publie",
  },
];

export default function HomePage() {
  const featuredArticle = articlesMock[0];
  const sideArticles = articlesMock.slice(1, 4);
  const featuredMain = articlesMock[1];
  const featuredSide = articlesMock.slice(2, 6);
  const latestArticles = articlesMock.slice(2, 8);

  return (
    <>
      <HeroSection featuredArticle={featuredArticle} sideArticles={sideArticles} />
      <FeaturedSection mainArticle={featuredMain} sideArticles={featuredSide} />
      <RegionsSection regions={[]} />
      <LatestSection articles={latestArticles} />
      <NewsletterSection />
    </>
  );
}
