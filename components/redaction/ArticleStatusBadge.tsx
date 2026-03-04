interface ArticleStatusBadgeProps {
  statut: "publie" | "brouillon";
}

export default function ArticleStatusBadge({ statut }: ArticleStatusBadgeProps) {
  if (statut === "publie") {
    return <span className="badge badge-success font-[family-name:var(--font-dm)] text-xs">Publié</span>;
  }
  return <span className="badge badge-warning font-[family-name:var(--font-dm)] text-xs">Brouillon</span>;
}
