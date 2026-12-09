import { ImageResponse } from "next/og";

import { SITE_NAME } from "@/constants/site";
import { getBlogPost } from "@/constants/blog";

export const alt = SITE_NAME;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

interface BlogOgImageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogOpenGraphImage({ params }: BlogOgImageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const title = post?.title ?? SITE_NAME;
  const excerpt = post?.excerpt ?? "Notes from the engineering floor.";

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px",
          background: "#09090b",
          color: "#f1f0f7",
        }}
      >
        <div
          style={{
            fontSize: 20,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#818cf8",
          }}
        >
          {SITE_NAME} / Floor notes
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              fontSize: title.length > 60 ? 44 : 56,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 24, color: "#9ba1b8", lineHeight: 1.4 }}>
            {excerpt}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
