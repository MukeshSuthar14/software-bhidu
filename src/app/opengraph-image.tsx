import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "software.bhidu: backend made simple";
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
          background: "#F59E0B",
          color: "#0E1012",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 200, letterSpacing: -4, lineHeight: 1 }}>Dekh Bhidu</div>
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
            background: "#0E1012",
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
