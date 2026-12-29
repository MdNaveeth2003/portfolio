import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const ogSize = { width: 1200, height: 630 };

/** The picture shown when a page is shared on LinkedIn, WhatsApp and so on. */
export async function ogImage({ title, subtitle, colors }: { title: string; subtitle: string; colors: string[] }) {
  const font = (f: string) => readFile(join(process.cwd(), "src/assets/fonts", f));
  const [bold, medium] = await Promise.all([font("archivo-og-bold.ttf"), font("archivo-og-medium.ttf")]);
  const heights = [120, 175, 150, 235, 210, 300, 360, 430];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b1826", color: "#eef3f3", fontFamily: "Archivo", padding: 70 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 760 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: title.length > 32 ? 66 : 82, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
            <div style={{ marginTop: 28, fontSize: 33, lineHeight: 1.35, color: "#a7b9c8" }}>{subtitle}</div>
          </div>
          <div style={{ fontSize: 28 }}>{title === site.name ? site.location : site.name}</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", marginLeft: "auto" }}>
          {heights.map((h, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", marginLeft: 12 }}>
              {Array.from({ length: Math.round(h / 24) }, (_, k) => (
                <div key={k} style={{ width: 14, height: 14, marginTop: 10, borderRadius: 7, background: k < 2 || i > 5 ? colors[i % colors.length] : "#3a5878" }} />
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Archivo", data: bold, weight: 700 },
        { name: "Archivo", data: medium, weight: 500 },
      ],
    },
  );
}
