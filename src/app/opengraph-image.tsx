import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const alt = "Software Bhidu: Kahan jaana hai, bhidu? Backend aur system design, bina boring theory.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asset = (name: string) => join(process.cwd(), "src/assets", name);

const [medium, extraBold, logo, avatar] = await Promise.all([
  readFile(asset("Outfit-Medium.ttf")),
  readFile(asset("Outfit-ExtraBold.ttf")),
  readFile(asset("logo.png"), "base64"),
  readFile(asset("logo-avatar.png"), "base64"),
]);

/** The clear-day colors from globals.css. ImageResponse can't read CSS variables. */
const INK = "#17131F";
const MUTED = "#5B5468";
const PINK = "#FF2E63";
const TAXI = "#FFB400";

const ROUTE = "M250 630V300H1000V0";
const TREES = "M710 412h0M782 402h0M712 484h0M784 462h0M708 542h0M782 530h0M22 618h0M70 618h0M118 618h0M1168 28h0M1184 74h0";

/** A still of the home page's CityMap, redrawn in pixels to fit around the two cards */
function CityMap() {
  return (
    <svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" style={{ position: "absolute", left: 0, top: 0 }}>
      <path d="M0 0H1200V630H0Z" fill="#DCD8EE" />
      <path d="M690 380H806V560H690ZM0 556H150V630H0ZM1140 0H1200V120H1140Z" fill="#8FCF8A" />
      <path d="M0 26C240 0 290 90 480 62S840 24 1200 88V0H0Z" fill="#6FC0EA" />
      <path d="M40 14C180 6 270 42 420 36S740 12 1040 44" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" strokeDasharray="26 34" strokeLinecap="round" />
      <path d={TREES} stroke="#5DAE62" strokeWidth="20" strokeLinecap="round" />
      <path d="M250 0V630M744 0V630M1000 0V630M0 300H1200M0 592H1200" stroke="#fff" strokeWidth="30" />
      <path d="M500 0V630M0 150H1200M1170 120V630" stroke="#fff" strokeWidth="16" />
      <path d={ROUTE} stroke={INK} strokeWidth="14" strokeLinejoin="round" />
      <path d={ROUTE} stroke={TAXI} strokeWidth="4" strokeDasharray="16 16" />
    </svg>
  );
}

function ChaloCar() {
  return (
    <svg width="116" height="80" viewBox="0 0 64 44" style={{ position: "absolute", left: 686, top: 222 }}>
      <path d="M6 30V20L16 18 23 7H44L53 18 59 21V32H6Z" fill={TAXI} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M21 18 26 11H33V18ZM37 11H42L47 18H37Z" fill="#fff" />
      <circle cx="18" cy="33" r="7" fill={INK} />
      <circle cx="47" cy="33" r="7" fill={INK} />
      <path d="M15 33h6M18 30v6M44 33h6M47 30v6" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

const card = {
  position: "absolute",
  top: 48,
  height: 534,
  display: "flex",
  flexDirection: "column",
  background: "#fff",
  borderRadius: 36,
  boxShadow: "0 14px 40px rgba(23, 19, 31, 0.22)",
  overflow: "hidden",
} as const;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div lang="hi-Latn" style={{ width: "100%", height: "100%", display: "flex", fontFamily: "Outfit", fontWeight: 500, color: INK }}>
        <CityMap />
        <ChaloCar />

        <div style={{ ...card, left: 52, width: 624, padding: "32px 44px 40px", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 38, fontWeight: 800, letterSpacing: -0.6 }}>
            <img src={`data:image/png;base64,${avatar}`} alt="" width={68} height={68} />
            {SITE_NAME}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 88, fontWeight: 800, letterSpacing: -1.8, lineHeight: 1.02 }}>
            <span>Kahan jaana</span>
            <span>hai, bhidu?</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 33, lineHeight: 1.2, color: MUTED }}>
            <span>Backend aur system design,</span>
            <span>bina boring theory.</span>
          </div>
          <div style={{ display: "flex", justifyContent: "center", padding: "14px 0", background: PINK, borderRadius: 18, fontSize: 36, fontWeight: 800 }}>
            Chalo
          </div>
        </div>

        <div style={{ ...card, left: 812, width: 336 }}>
          <div style={{ position: "relative", display: "flex", height: 408, alignItems: "flex-end", justifyContent: "center", background: "linear-gradient(#6FC0EA, #BFE6F8)" }}>
            <svg width="336" height="408" viewBox="0 0 336 408" style={{ position: "absolute", left: 0, top: 0 }}>
              <circle cx="276" cy="66" r="50" fill="#FFC93C" fillOpacity="0.3" />
              <circle cx="276" cy="66" r="32" fill="#FFC93C" />
              <path d="M40 84a30 30 0 0 1-3-60A48 48 0 0 1 126 22a34 34 0 0 1 36 62Z" fill="#fff" transform="translate(-28 24) scale(0.7)" />
            </svg>
            <img src={`data:image/png;base64,${logo}`} alt="" width={290} height={320} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", padding: "18px 28px" }}>
            <span style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Bhidu</span>
            <span style={{ fontSize: 28, color: MUTED }}>Tera driver</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Outfit", data: medium, weight: 500 },
        { name: "Outfit", data: extraBold, weight: 800 },
      ],
    }
  );
}
