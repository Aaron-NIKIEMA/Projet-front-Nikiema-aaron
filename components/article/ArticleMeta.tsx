import type { Auteur } from "@/types/auteur";
import Avatar from "@/components/media/Avatar";

interface ArticleMetaProps {
  auteur: Auteur;
  date: string;
  tempsLecture: number;
}

export default function ArticleMeta({ auteur, date, tempsLecture }: ArticleMetaProps) {
  const formattedDate = new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex items-center gap-3 font-[family-name:var(--font-dm)] text-sm text-[var(--color-gris)]">
      <Avatar src={auteur.avatarUrl} alt={auteur.nom} size="xs" />
      <span className="font-medium">{auteur.nom}</span>
      <span>·</span>
      <time dateTime={date}>{formattedDate}</time>
      <span>·</span>
      <span>{tempsLecture} min de lecture</span>
    </div>
  );
}
