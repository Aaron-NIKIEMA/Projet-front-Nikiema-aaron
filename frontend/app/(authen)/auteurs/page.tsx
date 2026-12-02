import type { Auteur } from "@/types/auteur";
import AuteurCard from "@/components/auteur/AuteurCard";
import Titre from "@/components/typography/Titre";
import SousTitre from "@/components/typography/SousTitre";

const auteursMock: (Auteur & { nbArticles: number })[] = [
  {
    id: "1",
    nom: "Chloé Martel",
    bio: "Spécialiste des questions de défense européenne et des relations transatlantiques.",
    specialite: "Défense & Stratégie",
    nbArticles: 12,
  },
  {
    id: "2",
    nom: "Ibrahim Diallo",
    bio: "Journaliste et analyste spécialisé dans les relations sino-africaines et les dynamiques du Sahel.",
    specialite: "Afrique & Développement",
    nbArticles: 9,
  },
  {
    id: "3",
    nom: "Sophie Leclerc",
    bio: "Experte en diplomatie multilatérale et en nonprolifération nucléaire.",
    specialite: "Diplomatie & Nucléaire",
    nbArticles: 7,
  },
  {
    id: "4",
    nom: "Carlos Mendoza",
    bio: "Chercheur en géoéconomie, spécialiste des ressources stratégiques en Amérique latine.",
    specialite: "Ressources & Amériques",
    nbArticles: 5,
  },
  {
    id: "5",
    nom: "Yuki Tanaka",
    bio: "Analyste des dynamiques indo-pacifiques et de la rivalité sino-américaine.",
    specialite: "Asie-Pacifique",
    nbArticles: 8,
  },
];

export default function AuteursPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-10">
        <Titre as="h1">Nos auteurs</Titre>
        <SousTitre className="mt-3">
          Découvrez les analystes et experts qui font vivre GéoPolitica.
        </SousTitre>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {auteursMock.map((auteur) => (
          <AuteurCard
            key={auteur.id}
            auteur={auteur}
            nbArticles={auteur.nbArticles}
          />
        ))}
      </div>
    </div>
  );
}
