import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "~/lib/utils";

export interface GalleryItemProps {
  src: string;
  alt: string;
  hasPlay?: boolean;
  className?: string;
}

export function GalleryItem({
  src,
  alt,
  hasPlay = false,
  className,
}: GalleryItemProps) {
  return (
    <div
      className={cn(
        "group relative aspect-square cursor-pointer overflow-hidden rounded-xl",
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-110"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
      />
      <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
      {hasPlay && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 shadow-md backdrop-blur-sm transition-transform group-hover:scale-110">
            <Play className="size-4 fill-foreground text-foreground" />
          </div>
        </div>
      )}
    </div>
  );
}
