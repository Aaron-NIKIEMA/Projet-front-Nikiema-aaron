import type { Article } from "@/types/article";
import ArticleHeader from "@/components/article/ArticleHeader";
import ArticleGrid from "@/components/article/ArticleGrid";
import Titre from "@/components/typography/Titre";

const articlesMock: Record<string, Article> = {
  "otan-europe-est": {
    id: "1",
    slug: "otan-europe-est",
    titre: "L'OTAN face à la recomposition des alliances en Europe de l'Est",
    sousTitre: "Une nouvelle donne stratégique qui redessine les frontières de l'influence occidentale",
    extrait: "Alors que les équilibres diplomatiques s'effritent, l'Alliance atlantique doit repenser sa posture.",
    contenu: `La reconfiguration des alliances en Europe de l'Est constitue l'un des défis majeurs de la politique étrangère occidentale au XXIe siècle. Depuis l'annexion de la Crimée en 2014, puis l'escalade des tensions à la frontière ukrainienne, l'architecture de sécurité européenne a été profondément ébranlée.

L'OTAN, pierre angulaire de la défense collective occidentale depuis 1949, se trouve confrontée à un paradoxe : jamais son existence n'a semblé aussi justifiée, mais jamais les divergences internes n'ont été aussi manifestes.

Les pays baltes et la Pologne plaident pour un renforcement massif de la présence militaire sur le flanc oriental, tandis que d'autres membres — notamment la France et l'Allemagne — tentent de maintenir des canaux de dialogue diplomatique ouverts.

Cette tension entre fermeté et dialogue reflète des visions stratégiques fondamentalement différentes de la sécurité européenne. Pour les pays d'Europe centrale et orientale, marqués par l'expérience soviétique, la dissuasion militaire reste le garant ultime de leur souveraineté. Pour les puissances d'Europe occidentale, une approche exclusivement militaire risque de nourrir une spirale d'escalade.

Au-delà de ces clivages, la question de l'autonomie stratégique européenne se pose avec une acuité nouvelle. Les incertitudes sur l'engagement américain à long terme en Europe poussent les Européens à repenser leur dépendance vis-à-vis de Washington dans le domaine de la défense.`,
    imageUrl: "/images/otan.jpg",
    categorie: "Défense",
    region: "Europe",
    auteur: { id: "1", nom: "Chloé Martel", bio: "Spécialiste des questions de défense européenne et des relations transatlantiques." },
    datePublication: "2026-02-28",
    tempsLecture: 8,
    featured: true,

    statut: "publie",
  },
  "chine-afrique-dette": {
    id: "2",
    slug: "chine-afrique-dette",
    titre: "La Chine et le piège de la dette en Afrique subsaharienne",
    extrait: "Pékin multiplie les prêts aux pays africains, mais à quel prix ?",
    contenu: `Le modèle de développement proposé par la Chine en Afrique repose sur un mécanisme en apparence simple : des prêts massifs pour financer des infrastructures — ports, routes, chemins de fer, centrales électriques — en échange d'un accès privilégié aux ressources naturelles du continent.

Ce « modèle chinois » d'aide au développement, présenté comme une alternative aux conditionnalités imposées par les institutions de Bretton Woods, séduit de nombreux dirigeants africains. Mais les critiques se multiplient face à l'accumulation de dettes parfois jugées insoutenables.

Le cas du Sri Lanka, contraint de céder le contrôle du port de Hambantota à une entreprise chinoise après avoir échoué à rembourser ses emprunts, est régulièrement cité comme un avertissement pour les pays africains.

Pourtant, la réalité est plus nuancée. Les études économiques montrent que la Chine n'est pas le principal créancier de la plupart des pays africains, et que les conditions de ses prêts ne sont pas systématiquement plus défavorables que celles proposées par d'autres bailleurs.`,
    imageUrl: "/images/chine-afrique.jpg",
    categorie: "Économie",
    region: "Afrique",
    auteur: { id: "2", nom: "Ibrahim Diallo", bio: "Journaliste et analyste spécialisé dans les relations sino-africaines." },
    datePublication: "2026-02-26",
    tempsLecture: 6,

    statut: "publie",
  },
};

const relatedArticlesMock: Article[] = [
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
];

interface ArticleSlugPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticleSlugPage({ params }: ArticleSlugPageProps) {
  const { slug } = await params;
  const article = articlesMock[slug];

  if (!article) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <Titre as="h1">Article non trouvé</Titre>
        <p className="mt-4 font-[family-name:var(--font-baskerville)] text-[var(--color-gris)]">
          L&apos;article que vous recherchez n&apos;existe pas ou a été déplacé.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <ArticleHeader article={article} />

      <article className="prose prose-lg max-w-none font-[family-name:var(--font-baskerville)] text-[var(--color-encre)] leading-relaxed">
        {article.contenu.split("\n\n").map((paragraph, index) => (
          <p key={index} className="mb-6">
            {paragraph}
          </p>
        ))}
      </article>

      <div className="mt-16 border-t border-[var(--color-bordure)] pt-12">
        <Titre as="h3" className="mb-8">
          Articles similaires
        </Titre>
        <ArticleGrid articles={relatedArticlesMock} />
      </div>
    </div>
  );
}
