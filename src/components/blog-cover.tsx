import Image from "next/image";

import type { BlogCover as BlogCoverData } from "@/constants/blog";

interface BlogCoverProps {
  cover: BlogCoverData;
  sizes: string;
  priority?: boolean;
  className?: string;
}

export const BlogCover = ({
  cover,
  sizes,
  priority = false,
  className = "",
}: BlogCoverProps) => {
  return (
    <div className={`relative overflow-hidden bg-surface-high ${className}`}>
      <Image
        src={cover.src}
        alt={cover.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
};
