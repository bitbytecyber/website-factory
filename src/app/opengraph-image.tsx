import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.seo.defaultTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social card for every route. Override per route with its own opengraph-image file. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#f4f1ea",
        color: "#23211c",
        fontFamily: "serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30 }}>
        <div style={{ width: 28, height: 28, borderRadius: 999, background: "#dc5a2a" }} />
        {siteConfig.name}
      </div>
      <div style={{ display: "flex", fontSize: 84, lineHeight: 1, letterSpacing: -2, maxWidth: 980 }}>
        {siteConfig.tagline}
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#5f5b52", fontFamily: "monospace" }}>
        AGENTIC AI · MULTI-AGENT SYSTEMS · AUTOMATION · SOFTWARE
      </div>
    </div>,
    size,
  );
}
