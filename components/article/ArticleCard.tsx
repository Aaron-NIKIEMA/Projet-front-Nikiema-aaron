import type { Article } from "@/types/article";
import Link from "next/link";
import Image from "@/components/media/Image";
import Badge from "@/components/typography/Badge";
import ArticleMeta from "@/components/article/ArticleMeta";

interface ArticleCardProps {
  article: Article;
  compact?: boolean;
}

export default function ArticleCard({ article, compact = false }: ArticleCardProps) {
  return (
    <Link href={`/articles/${article.slug}`} className="group">
      <div className="card bg-base-100 border border-[var(--color-bordure)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-b-[var(--color-accent)] hover:border-b-2">
        {!compact && (
          <figure className="relative h-48 overflow-hidden">
            <Image
              src={article.imageUrl}
              alt={article.titre}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </figure>
        )}
        <div className="card-body p-4">
          <Badge label={article.categorie} variant="accent" />
          <h3 className="card-title font-[family-name:var(--font-playfair)] text-lg font-bold leading-snug text-[var(--color-encre)]">
            {article.titre}
          </h3>
          {!compact && (
            <p className="font-[family-name:var(--font-baskerville)] text-sm leading-relaxed text-[var(--color-gris)] line-clamp-2">
              {article.extrait}
            </p>
          )}
          <ArticleMeta
            auteur={article.auteur}
            date={article.datePublication}
            tempsLecture={article.tempsLecture}
          />
        </div>
      </div>
    </Link>
  );
}
