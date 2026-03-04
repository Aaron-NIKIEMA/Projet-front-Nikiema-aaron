import type { Article } from "@/types/article";
import Link from "next/link";
import Image from "@/components/media/Image";
import Badge from "@/components/typography/Badge";
import ArticleMeta from "@/components/article/ArticleMeta";

interface ArticleCardFeaturedProps {
  article: Article;
}

export default function ArticleCardFeatured({ article }: ArticleCardFeaturedProps) {
  return (
    <Link href={`/articles/${article.slug}`} className="group">
      <div className="card bg-base-100 border border-[var(--color-bordure)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-b-[var(--color-accent)] hover:border-b-2">
        <figure className="relative h-64 md:h-80 overflow-hidden">
          <Image
            src={article.imageUrl}
            alt={article.titre}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </figure>
        <div className="card-body p-6">
          <Badge label={article.categorie} variant="accent" />
          <h2 className="card-title font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-black leading-tight text-[var(--color-encre)]">
            {article.titre}
          </h2>
          {article.sousTitre && (
            <p className="font-[family-name:var(--font-baskerville)] text-base italic text-[var(--color-gris)]">
              {article.sousTitre}
            </p>
          )}
          <p className="font-[family-name:var(--font-baskerville)] text-sm leading-relaxed text-[var(--color-gris)] line-clamp-3">
            {article.extrait}
          </p>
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
