import type { Article } from "@/types/article";
import Image from "@/components/media/Image";
import Badge from "@/components/typography/Badge";
import ArticleMeta from "@/components/article/ArticleMeta";
import Titre from "@/components/typography/Titre";

interface ArticleHeaderProps {
  article: Article;
}

export default function ArticleHeader({ article }: ArticleHeaderProps) {
  return (
    <header className="mb-8">
      <div className="mb-4 flex items-center gap-3">
        <Badge label={article.categorie} variant="accent" />
        <Badge label={article.region} variant="outline" />
      </div>
      <Titre as="h1" className="mb-4">
        {article.titre}
      </Titre>
      {article.sousTitre && (
        <p className="mb-6 font-[family-name:var(--font-baskerville)] text-xl italic leading-relaxed text-[var(--color-gris)]">
          {article.sousTitre}
        </p>
      )}
      <ArticleMeta
        auteur={article.auteur}
        date={article.datePublication}
        tempsLecture={article.tempsLecture}
      />
      <div className="relative mt-8 h-72 md:h-96 w-full overflow-hidden rounded-lg">
        <Image
          src={article.imageUrl}
          alt={article.titre}
          fill
          className="object-cover"
          priority
        />
      </div>
    </header>
  );
}
