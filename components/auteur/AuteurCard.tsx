import type { Auteur } from "@/types/auteur";
import Link from "next/link";
import Avatar from "@/components/media/Avatar";

interface AuteurCardProps {
  auteur: Auteur;
  nbArticles?: number;
}

export default function AuteurCard({ auteur, nbArticles = 0 }: AuteurCardProps) {
  return (
    <Link href={`/auteurs/${auteur.id}`} className="group">
      <div className="card bg-base-100 border border-[var(--color-bordure)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-b-[var(--color-accent)] hover:border-b-2">
        <div className="card-body items-center text-center p-6">
          <Avatar src={auteur.avatarUrl} alt={auteur.nom} size="md" />
          <h3 className="card-title font-[family-name:var(--font-playfair)] text-lg font-bold text-[var(--color-encre)]">
            {auteur.nom}
          </h3>
          {auteur.specialite && (
            <p className="font-[family-name:var(--font-dm)] text-xs uppercase tracking-wider text-[var(--color-accent)]">
              {auteur.specialite}
            </p>
          )}
          {auteur.bio && (
            <p className="font-[family-name:var(--font-baskerville)] text-sm text-[var(--color-gris)] line-clamp-2">
              {auteur.bio}
            </p>
          )}
          <span className="font-[family-name:var(--font-dm)] text-xs text-[var(--color-gris)]">
            {nbArticles} article{nbArticles > 1 ? "s" : ""}
          </span>
        </div>
      </div>
    </Link>
  );
}
