import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Software Bhidu: backend made simple";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const anek = await readFile(
  join(process.cwd(), "src/assets/AnekLatin-CondensedExtraBold.ttf")
);

const logo = await readFile(join(process.cwd(), "src/assets/logo.png"), "base64");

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
          background: "#6FC0EA",
          color: "#17131F",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 150, letterSpacing: -4, lineHeight: 1 }}>Chalo, bhidu?</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/png;base64,${logo}`}
            alt=""
            width={290}
            height={320}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            background: "#FF2E63",
            color: "#17131F",
            fontSize: 60,
            padding: "36px 44px",
            borderRadius: 32,
          }}
        >
          <span>Backend made simple</span>
          <span>Software Bhidu</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Anek", data: anek, weight: 800 }] }
  );
}
