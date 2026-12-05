import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = `data:image/svg+xml;base64,${await readFile(join(process.cwd(), "public/logo.svg"), "base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#21245b", color: "#f2f5fb" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> only */}
        <img src={logo} alt="" width={373} height={120} />
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.15, maxWidth: 950 }}>Engineering the Future. Transforming Possibilities.</div>
        <div style={{ display: "flex", fontSize: 28, color: "#b4b8d8", borderTop: "3px solid #f6ee14", paddingTop: 28 }}>{site.motto}</div>
      </div>
    ),
    size,
  );
}
