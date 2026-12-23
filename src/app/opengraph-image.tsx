import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "software.bhidu: backend made simple";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const anek = await readFile(
  join(process.cwd(), "src/assets/AnekLatin-CondensedExtraBold.ttf")
);

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px 72px 72px",
          background: "#B6FF00",
          color: "#0E1012",
        }}
      >
        <div style={{ fontSize: 290, letterSpacing: -6, lineHeight: 1 }}>Dekh Bhidu</div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            background: "#141923",
            color: "#F59E0B",
            fontSize: 60,
            padding: "36px 44px",
          }}
        >
          <span>Backend made simple</span>
          <span>software.bhidu</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Anek", data: anek, weight: 800 }] }
  );
}
