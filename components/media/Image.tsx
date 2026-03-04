"use client";

import { useState } from "react";
import NextImage, { ImageProps as NextImageProps } from "next/image";

interface ImageComponentProps extends Omit<NextImageProps, 'src'> {
  className?: string;
  src?: string;
  slug?: string;
}

export default function Image({ className = "", alt, src: initialSrc, slug = "default", ...props }: ImageComponentProps) {
  const fallback = `https://picsum.photos/seed/${slug}/800/450`;
  const resolved = initialSrc && (initialSrc.startsWith('http') || initialSrc.startsWith('/')) ? initialSrc : fallback;
  const [src, setSrc] = useState(resolved);

  return (
    <NextImage
      className={`object-cover ${className}`}
      alt={alt}
      src={src}
      onError={() => setSrc(fallback)}
      {...props}
    />
  );
}
