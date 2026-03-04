"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import ArticleForm from "@/components/redaction/ArticleForm";
import Titre from "@/components/typography/Titre";
import type { Article } from "@/types/article";

const ARTICLES_KEY = "geopol_articles";

export default function NouvelArticlePage() {
  const { user, role, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated || role !== "auteur") {
      router.push("/home");
    }
  }, [isAuthenticated, role, router]);

  function handleSubmit(data: Partial<Article>) {
    if (!user) return;

    const article: Article = {
      id: `art-${Date.now()}`,
      titre: data.titre!,
      slug: data.slug!,
      sousTitre: data.sousTitre,
      extrait: data.extrait!,
      contenu: data.contenu!,
      imageUrl: data.imageUrl || "",
      categorie: data.categorie!,
      region: data.region!,
      datePublication: new Date().toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      tempsLecture: Math.max(1, Math.round((data.contenu?.split(" ").length || 0) / 200)),
      auteur: {
        id: user.id,
        nom: user.nom,
      },
      statut: data.statut || "brouillon",
    };

    try {
      const stored = localStorage.getItem(ARTICLES_KEY);
      const all: Article[] = stored ? JSON.parse(stored) : [];
      all.unshift(article);
      localStorage.setItem(ARTICLES_KEY, JSON.stringify(all));
    } catch {
      // ignore
    }

    router.push("/redaction");
  }

  if (!isAuthenticated || role !== "auteur") return null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Titre as="h1" className="mb-8">
        Nouvel article
      </Titre>
      <ArticleForm mode="creation" onSubmit={handleSubmit} />
    </div>
  );
}
