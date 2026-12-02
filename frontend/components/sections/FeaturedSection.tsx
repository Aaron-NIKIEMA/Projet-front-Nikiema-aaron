import type { Article } from "@/types/article";
import Link from "next/link";
import ArticleCardFeatured from "@/components/article/ArticleCardFeatured";
import Badge from "@/components/typography/Badge";
import ArticleMeta from "@/components/article/ArticleMeta";
import Titre from "@/components/typography/Titre";

interface FeaturedSectionProps {
  mainArticle: Article;
  sideArticles: Article[];
}

export default function FeaturedSection({ mainArticle, sideArticles }: FeaturedSectionProps) {
  return (
    <section className="py-12 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between border-b-2 border-[var(--color-accent)] pb-3">
          <Titre as="h2" className="text-2xl md:text-3xl">
            À la une
          </Titre>
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ArticleCardFeatured article={mainArticle} />
          </div>
          <div className="lg:col-span-2">
            <ol className="flex flex-col divide-y divide-[var(--color-bordure)]">
              {sideArticles.map((article, index) => (
                <li key={article.id} className="py-4 first:pt-0 last:pb-0">
                  <Link href={`/articles/${article.slug}`} className="group flex gap-4">
                    <span className="font-[family-name:var(--font-playfair)] text-3xl font-black text-[var(--color-bordure)] group-hover:text-[var(--color-accent)] transition-colors">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex flex-col gap-2">
                      <Badge label={article.categorie} variant="accent" />
                      <h3 className="font-[family-name:var(--font-playfair)] text-base font-bold leading-snug text-[var(--color-encre)] group-hover:text-[var(--color-accent)] transition-colors">
                        {article.titre}
                      </h3>
                      <ArticleMeta
                        auteur={article.auteur}
                        date={article.datePublication}
                        tempsLecture={article.tempsLecture}
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
