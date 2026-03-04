interface BadgeProps {
  label: string;
  variant?: "default" | "accent" | "outline";
  className?: string;
}

export default function Badge({ label, variant = "default", className = "" }: BadgeProps) {
  const variantClasses = {
    default: "badge-ghost bg-[var(--color-bordure)] text-[var(--color-encre)]",
    accent: "bg-[var(--color-accent)] text-white border-none",
    outline: "badge-outline border-[var(--color-bordure)] text-[var(--color-gris)]",
  };

  return (
    <span
      className={`badge badge-sm font-[family-name:var(--font-dm)] text-xs uppercase tracking-wider ${variantClasses[variant]} ${className}`}
    >
      {label}
    </span>
  );
}
