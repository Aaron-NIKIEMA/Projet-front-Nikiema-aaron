interface SousTitreProps {
  children: React.ReactNode;
  className?: string;
}

export default function SousTitre({ children, className = "" }: SousTitreProps) {
  return (
    <p
      className={`font-[family-name:var(--font-baskerville)] text-lg leading-relaxed text-[var(--color-gris)] ${className}`}
    >
      {children}
    </p>
  );
}
