"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Article } from "@/types/article";
import { CATEGORIES, REGIONS } from "@/data/constants";

interface ArticleFormProps {
  mode: "creation" | "edition";
  initialData?: Article;
  onSubmit: (article: Omit<Article, "id" | "auteur" | "datePublication" | "tempsLecture">) => void;
}

export default function ArticleForm({ mode, initialData, onSubmit }: ArticleFormProps) {
  const router = useRouter();

  const [titre, setTitre] = useState(initialData?.titre ?? "");
  const [sousTitre, setSousTitre] = useState(initialData?.sousTitre ?? "");
  const [extrait, setExtrait] = useState(initialData?.extrait ?? "");
  const [contenu, setContenu] = useState(initialData?.contenu ?? "");
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl ?? "");
  const [categorie, setCategorie] = useState(initialData?.categorie ?? CATEGORIES[0]);
  const [region, setRegion] = useState(initialData?.region ?? REGIONS[0]);
  const [isPublie, setIsPublie] = useState(initialData?.statut === "publie");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!titre.trim()) {
      setError("Le titre est requis.");
      return;
    }
    if (!extrait.trim()) {
      setError("L'extrait est requis.");
      return;
    }
    if (!contenu.trim()) {
      setError("Le contenu est requis.");
      return;
    }
    if (!categorie) {
      setError("La catégorie est requise.");
      return;
    }
    if (!region) {
      setError("La région est requise.");
      return;
    }

    const slug =
      initialData?.slug ??
      titre
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    onSubmit({
      slug,
      titre,
      sousTitre,
      extrait,
      contenu,
      imageUrl,
      categorie,
      region,
      statut: isPublie ? "publie" : "brouillon",
      featured: false,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div role="alert" className="alert alert-error text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <label className="form-control w-full">
        <div className="label">
          <span className="label-text font-[family-name:var(--font-dm)]">Titre *</span>
        </div>
        <input
          type="text"
          placeholder="Titre de l'article"
          className="input input-bordered w-full font-[family-name:var(--font-dm)]"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
        />
      </label>

      <label className="form-control w-full">
        <div className="label">
          <span className="label-text font-[family-name:var(--font-dm)]">Sous-titre</span>
        </div>
        <input
          type="text"
          placeholder="Sous-titre optionnel"
          className="input input-bordered w-full font-[family-name:var(--font-dm)]"
          value={sousTitre}
          onChange={(e) => setSousTitre(e.target.value)}
        />
      </label>

      <label className="form-control w-full">
        <div className="label">
          <span className="label-text font-[family-name:var(--font-dm)]">Extrait *</span>
        </div>
        <textarea
          placeholder="Résumé court de l'article"
          className="textarea textarea-bordered w-full font-[family-name:var(--font-dm)]"
          rows={2}
          value={extrait}
          onChange={(e) => setExtrait(e.target.value)}
        />
      </label>

      <label className="form-control w-full">
        <div className="label">
          <span className="label-text font-[family-name:var(--font-dm)]">Contenu *</span>
        </div>
        <textarea
          placeholder="Rédigez votre article ici..."
          className="textarea textarea-bordered w-full font-[family-name:var(--font-dm)]"
          rows={10}
          value={contenu}
          onChange={(e) => setContenu(e.target.value)}
        />
      </label>

      <label className="form-control w-full">
        <div className="label">
          <span className="label-text font-[family-name:var(--font-dm)]">Image (URL)</span>
        </div>
        <input
          type="text"
          placeholder="https://example.com/image.jpg"
          className="input input-bordered w-full font-[family-name:var(--font-dm)]"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
      </label>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="form-control w-full">
          <div className="label">
            <span className="label-text font-[family-name:var(--font-dm)]">Catégorie *</span>
          </div>
          <select
            className="select select-bordered w-full font-[family-name:var(--font-dm)]"
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="form-control w-full">
          <div className="label">
            <span className="label-text font-[family-name:var(--font-dm)]">Région *</span>
          </div>
          <select
            className="select select-bordered w-full font-[family-name:var(--font-dm)]"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="form-control">
        <label className="label cursor-pointer justify-start gap-4">
          <span className="label-text font-[family-name:var(--font-dm)]">
            {isPublie ? "Publié" : "Brouillon"}
          </span>
          <input
            type="checkbox"
            className="toggle toggle-success"
            checked={isPublie}
            onChange={(e) => setIsPublie(e.target.checked)}
          />
        </label>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          className="btn flex-1 bg-[var(--color-accent)] border-[var(--color-accent)] text-white font-[family-name:var(--font-dm)] font-bold hover:bg-red-800"
        >
          {mode === "creation" ? "Publier l'article" : "Enregistrer les modifications"}
        </button>
        <button
          type="button"
          className="btn btn-ghost font-[family-name:var(--font-dm)]"
          onClick={() => router.push("/redaction")}
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
