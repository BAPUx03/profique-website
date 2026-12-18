import Image from "next/image";

interface ContentImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** Fills its positioned parent. SVG placeholders skip the optimizer, real photos go through it. */
export function ContentImage({ src, alt, sizes, priority = false, className = "" }: ContentImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={src.endsWith(".svg")}
      className={`object-cover ${className}`}
    />
  );
}
