"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import ArticleForm from "@/components/redaction/ArticleForm";
import Titre from "@/components/typography/Titre";
import type { Article } from "@/types/article";

const ARTICLES_KEY = "geopol_articles";

export default function EditerArticlePage() {
  const { role, isAuthenticated } = useAuth();
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;

  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated || role !== "auteur") {
      router.push("/home");
      return;
    }

    try {
      const stored = localStorage.getItem(ARTICLES_KEY);
      const all: Article[] = stored ? JSON.parse(stored) : [];
      const found = all.find((a) => a.slug === slug);
      setArticle(found || null);
    } catch {
      setArticle(null);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, role, router, slug]);

  function handleSubmit(data: Partial<Article>) {
    if (!article) return;

    try {
      const stored = localStorage.getItem(ARTICLES_KEY);
      const all: Article[] = stored ? JSON.parse(stored) : [];
      const idx = all.findIndex((a) => a.slug === slug);
      if (idx !== -1) {
        all[idx] = {
          ...all[idx],
          titre: data.titre!,
          sousTitre: data.sousTitre,
          extrait: data.extrait!,
          contenu: data.contenu!,
          imageUrl: data.imageUrl || all[idx].imageUrl,
          categorie: data.categorie!,
          region: data.region!,
          statut: data.statut || all[idx].statut,
          slug: data.slug || all[idx].slug,
        };
        localStorage.setItem(ARTICLES_KEY, JSON.stringify(all));
      }
    } catch {
      // ignore
    }

    router.push("/redaction");
  }

  if (!isAuthenticated || role !== "auteur") return null;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <span className="loading loading-spinner loading-lg text-[var(--color-accent)]" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <Titre as="h1" className="mb-4">
          Article introuvable
        </Titre>
        <p className="font-[family-name:var(--font-baskerville)] text-[var(--color-gris)]">
          L&apos;article demandé n&apos;existe pas ou a été supprimé.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Titre as="h1" className="mb-8">
        Éditer — {article.titre}
      </Titre>
      <ArticleForm mode="edition" initialData={article} onSubmit={handleSubmit} />
    </div>
  );
}
