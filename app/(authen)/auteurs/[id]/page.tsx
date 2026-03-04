import type { Auteur } from "@/types/auteur";
import type { Article } from "@/types/article";
import Avatar from "@/components/media/Avatar";
import ArticleGrid from "@/components/article/ArticleGrid";
import Titre from "@/components/typography/Titre";

const auteursMock: Record<string, Auteur> = {
  "1": {
    id: "1",
    nom: "Chloé Martel",
    bio: "Spécialiste des questions de défense européenne et des relations transatlantiques. Diplômée de Sciences Po Paris et de la London School of Economics, elle analyse depuis plus de dix ans les mutations de l'architecture de sécurité européenne.",
    specialite: "Défense & Stratégie",
  },
  "2": {
    id: "2",
    nom: "Ibrahim Diallo",
    bio: "Journaliste et analyste spécialisé dans les relations sino-africaines et les dynamiques du Sahel. Basé à Dakar, il couvre les enjeux géopolitiques du continent africain pour plusieurs médias internationaux.",
    specialite: "Afrique & Développement",
  },
  "3": {
    id: "3",
    nom: "Sophie Leclerc",
    bio: "Experte en diplomatie multilatérale et en nonprolifération nucléaire. Ancienne consultante auprès de l'AIEA, elle décrypte les négociations internationales les plus complexes.",
    specialite: "Diplomatie & Nucléaire",
  },
  "4": {
    id: "4",
    nom: "Carlos Mendoza",
    bio: "Chercheur en géoéconomie, spécialiste des ressources stratégiques en Amérique latine. Ses travaux portent sur le lithium, le cuivre et les terres rares.",
    specialite: "Ressources & Amériques",
  },
  "5": {
    id: "5",
    nom: "Yuki Tanaka",
    bio: "Analyste des dynamiques indo-pacifiques et de la rivalité sino-américaine. Basée à Tokyo, elle suit les évolutions stratégiques de la région la plus disputée du monde.",
    specialite: "Asie-Pacifique",
  },
};

const articlesMock: Article[] = [
  {
    id: "1",
    slug: "otan-europe-est",
    titre: "L'OTAN face à la recomposition des alliances en Europe de l'Est",
    extrait: "Alors que les équilibres diplomatiques s'effritent, l'Alliance atlantique doit repenser sa posture.",
    contenu: "",
    imageUrl: "",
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
    extrait: "Bruxelles accélère la construction d'une défense européenne commune.",
    contenu: "",
    imageUrl: "",
    categorie: "Défense",
    region: "Europe",
    auteur: { id: "1", nom: "Chloé Martel" },
    datePublication: "2026-02-16",
    tempsLecture: 8,
    statut: "publie",
  },
  {
    id: "2",
    slug: "chine-afrique-dette",
    titre: "La Chine et le piège de la dette en Afrique subsaharienne",
    extrait: "Pékin multiplie les prêts aux pays africains, mais à quel prix ?",
    contenu: "",
    imageUrl: "",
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
    imageUrl: "",
    categorie: "Sécurité",
    region: "Afrique",
    auteur: { id: "2", nom: "Ibrahim Diallo" },
    datePublication: "2026-02-18",
    tempsLecture: 5,
    statut: "publie",
  },
  {
    id: "3",
    slug: "iran-nucleaire-negociations",
    titre: "Iran : les négociations nucléaires dans l'impasse",
    extrait: "Le programme nucléaire iranien continue de polariser la communauté internationale.",
    contenu: "",
    imageUrl: "",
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
    imageUrl: "",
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
    imageUrl: "",
    categorie: "Stratégie",
    region: "Asie-Pacifique",
    auteur: { id: "5", nom: "Yuki Tanaka" },
    datePublication: "2026-02-20",
    tempsLecture: 9,
    statut: "publie",
  },
];

interface AuteurDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function AuteurDetailPage({ params }: AuteurDetailPageProps) {
  const { id } = await params;
  const auteur = auteursMock[id];

  if (!auteur) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <Titre as="h1">Auteur non trouvé</Titre>
        <p className="mt-4 font-[family-name:var(--font-baskerville)] text-[var(--color-gris)]">
          Cet auteur n&apos;existe pas ou a été retiré.
        </p>
      </div>
    );
  }

  const auteurArticles = articlesMock.filter((a) => a.auteur.id === id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-12 flex flex-col items-center gap-4 text-center md:flex-row md:items-start md:text-left md:gap-8">
        <Avatar src={auteur.avatarUrl} alt={auteur.nom} size="md" />
        <div>
          <Titre as="h1">{auteur.nom}</Titre>
          {auteur.specialite && (
            <p className="mt-1 font-[family-name:var(--font-dm)] text-sm uppercase tracking-wider text-[var(--color-accent)]">
              {auteur.specialite}
            </p>
          )}
          {auteur.bio && (
            <p className="mt-4 max-w-2xl font-[family-name:var(--font-baskerville)] text-base leading-relaxed text-[var(--color-gris)]">
              {auteur.bio}
            </p>
          )}
        </div>
      </div>

      <div className="border-t-2 border-[var(--color-accent)] pt-8">
        <Titre as="h2" className="mb-8 text-2xl">
          Ses articles ({auteurArticles.length})
        </Titre>
        {auteurArticles.length > 0 ? (
          <ArticleGrid articles={auteurArticles} />
        ) : (
          <p className="font-[family-name:var(--font-baskerville)] text-[var(--color-gris)]">
            Aucun article publié pour le moment.
          </p>
        )}
      </div>
    </div>
  );
}
