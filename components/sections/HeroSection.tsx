import type { Article } from "@/types/article";
import ArticleCardFeatured from "@/components/article/ArticleCardFeatured";
import ArticleCard from "@/components/article/ArticleCard";

interface HeroSectionProps {
  featuredArticle: Article;
  sideArticles: Article[];
}

export default function HeroSection({ featuredArticle, sideArticles }: HeroSectionProps) {
  return (
    <section className="bg-[var(--color-sombre)] py-10 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ArticleCardFeatured article={featuredArticle} />
          </div>
          <div className="flex flex-col gap-4">
            {sideArticles.map((article) => (
              <ArticleCard key={article.id} article={article} compact />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
