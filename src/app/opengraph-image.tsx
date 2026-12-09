import { ImageResponse } from "next/og";

import { SITE_NAME, SITE_TAGLINE } from "@/constants/site";

export const alt = `${SITE_NAME}. ${SITE_TAGLINE}.`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#818cf8",
          }}
        >
          {SITE_NAME}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            Graduate as a working engineer.
          </div>
          <div style={{ fontSize: 28, color: "#9ba1b8", lineHeight: 1.4 }}>
            Walk into hiring with proof. Real PRs, a live SaaS, no fake 100% placement.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
