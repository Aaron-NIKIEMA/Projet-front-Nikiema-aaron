"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Article } from "@/types/article";
import { useAuth } from "@/context/AuthContext";
import ArticleStatusBadge from "@/components/redaction/ArticleStatusBadge";
import Titre from "@/components/typography/Titre";

const ARTICLES_KEY = "geopol_articles";

type TabValue = "publies" | "brouillons" | "nouveau";

export default function RedactionPage() {
  const { user, role, isAuthenticated } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<TabValue>("publies");
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    if (!isAuthenticated || role !== "auteur") {
      router.push("/home");
      return;
    }
  }, [isAuthenticated, role, router]);

  const loadArticles = useCallback(() => {
    try {
      const stored = localStorage.getItem(ARTICLES_KEY);
      const all: Article[] = stored ? JSON.parse(stored) : [];
      setArticles(all.filter((a) => a.auteur.id === user?.id));
    } catch {
      setArticles([]);
    }
  }, [user?.id]);

  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  function handleDelete(slug: string) {
    try {
      const stored = localStorage.getItem(ARTICLES_KEY);
      const all: Article[] = stored ? JSON.parse(stored) : [];
      const updated = all.filter((a) => a.slug !== slug);
      localStorage.setItem(ARTICLES_KEY, JSON.stringify(updated));
      loadArticles();
    } catch {
      // ignore
    }
  }

  const publies = articles.filter((a) => a.statut === "publie");
  const brouillons = articles.filter((a) => a.statut === "brouillon");

  if (!isAuthenticated || role !== "auteur") return null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Titre as="h1" className="mb-8">
        Mon espace rédaction
      </Titre>

      <div role="tablist" className="tabs tabs-boxed mb-8">
        <button
          role="tab"
          className={`tab font-[family-name:var(--font-dm)] ${tab === "publies" ? "tab-active" : ""}`}
          onClick={() => setTab("publies")}
        >
          Publiés ({publies.length})
        </button>
        <button
          role="tab"
          className={`tab font-[family-name:var(--font-dm)] ${tab === "brouillons" ? "tab-active" : ""}`}
          onClick={() => setTab("brouillons")}
        >
          Brouillons ({brouillons.length})
        </button>
        <Link
          href="/redaction/nouvel-article"
          role="tab"
          className="tab font-[family-name:var(--font-dm)] text-[var(--color-accent)]"
        >
          + Nouvel article
        </Link>
      </div>

      {tab === "publies" && (
        <ArticleList articles={publies} onDelete={handleDelete} />
      )}
      {tab === "brouillons" && (
        <ArticleList articles={brouillons} onDelete={handleDelete} />
      )}
    </div>
  );
}

function ArticleList({
  articles,
  onDelete,
}: {
  articles: Article[];
  onDelete: (slug: string) => void;
}) {
  if (articles.length === 0) {
    return (
      <p className="font-[family-name:var(--font-baskerville)] text-[var(--color-gris)]">
        Aucun article dans cette catégorie.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {articles.map((article) => (
        <div
          key={article.slug}
          className="card bg-base-100 border border-[var(--color-bordure)] p-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <ArticleStatusBadge statut={article.statut} />
                <span className="font-[family-name:var(--font-dm)] text-xs text-[var(--color-gris)]">
                  {article.datePublication}
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-[var(--color-encre)]">
                {article.titre}
              </h3>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/redaction/${article.slug}/editer`}
                className="btn btn-sm btn-ghost font-[family-name:var(--font-dm)]"
              >
                Éditer
              </Link>
              <button
                className="btn btn-sm btn-error btn-outline font-[family-name:var(--font-dm)]"
                onClick={() => onDelete(article.slug)}
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
