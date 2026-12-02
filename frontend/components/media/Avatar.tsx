import Image from "@/components/media/Image";

interface AvatarProps {
  src?: string;
  alt: string;
  size?: "xs" | "sm" | "md";
}

const sizeMap = {
  xs: "w-6",
  sm: "w-8",
  md: "w-10",
};

export default function Avatar({ src, alt, size = "sm" }: AvatarProps) {
  return (
    <div className="avatar">
      <div className={`${sizeMap[size]} rounded-full`}>
        {src ? (
          <Image
            src={src}
            alt={alt}
            width={40}
            height={40}
            className="rounded-full"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[var(--color-bordure)] font-[family-name:var(--font-dm)] text-xs font-medium text-[var(--color-gris)]">
            {alt.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
    </div>
  );
}
