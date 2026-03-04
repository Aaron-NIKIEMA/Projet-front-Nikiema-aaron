import type { Article } from "@/types/article";
import Link from "next/link";
import ArticleGrid from "@/components/article/ArticleGrid";
import Titre from "@/components/typography/Titre";

interface LatestSectionProps {
  articles: Article[];
}

export default function LatestSection({ articles }: LatestSectionProps) {
  return (
    <section className="py-12 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between border-b-2 border-[var(--color-accent)] pb-3">
          <Titre as="h2" className="text-2xl md:text-3xl">
            Dernières publications
          </Titre>
          <Link
            href="/articles"
            className="font-[family-name:var(--font-dm)] text-sm font-medium text-[var(--color-accent)] hover:underline"
          >
            Voir tous les articles →
          </Link>
        </div>
        <ArticleGrid articles={articles} />
      </div>
    </section>
  );
}
