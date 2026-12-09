import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "#0B0C12",
          color: "#818cf8",
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: "-0.04em",
        }}
      >
        D
      </div>
    ),
    size,
  );
}
