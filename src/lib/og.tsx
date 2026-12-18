import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared social image: black background, white wordmark, lime accent. */
export async function renderOgImage(title: string, label: string) {
  const wordmark = await readFile(join(process.cwd(), "public/brand/profique-wordmark-white.svg"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0B0B0B",
          color: "#FFFFFF",
          borderBottom: "16px solid #D7FF00",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image does not run inside ImageResponse */}
        <img src={`data:image/svg+xml;base64,${wordmark}`} width={285} height={60} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 28, color: "#D7FF00" }}>{label}</div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 84, lineHeight: 1.05, letterSpacing: "-0.035em" }}>
            {title}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
