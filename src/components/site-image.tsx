import type { SiteImage as SiteImageData } from "@/content/site";

interface SiteImageProps {
  image: SiteImageData;
  className?: string;
  priority?: boolean;
}

export function SiteImage({ image, className, priority = false }: SiteImageProps) {
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}