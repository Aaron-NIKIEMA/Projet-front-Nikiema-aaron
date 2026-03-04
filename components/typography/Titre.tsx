interface TitreProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
}

export default function Titre({ children, as: Tag = "h2", className = "" }: TitreProps) {
  const sizeClasses = {
    h1: "text-4xl md:text-5xl lg:text-6xl",
    h2: "text-3xl md:text-4xl",
    h3: "text-2xl md:text-3xl",
    h4: "text-xl md:text-2xl",
  };

  return (
    <Tag
      className={`font-[family-name:var(--font-playfair)] font-black leading-tight text-[var(--color-encre)] ${sizeClasses[Tag]} ${className}`}
    >
      {children}
    </Tag>
  );
}
