import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Ryo Pakaya — Software Engineer and Content Creator";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portrait = await readFile(
    join(process.cwd(), "public/images/profile/ryo-portrait.png"),
  );
  const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: "56px 64px",
        backgroundColor: "#17191D",
        color: "#F4F1EA",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          width: 640,
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "1px",
            }}
          >
            RYO PAKAYA<span style={{ color: "#FF795E" }}>®</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: "9px 13px",
              border: "1px solid #383C43",
              borderRadius: 999,
              color: "#A6A6A6",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "2px",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: 999,
                backgroundColor: "#FF795E",
              }}
            />
            PERSONAL WEBSITE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 54,
              fontWeight: 700,
              letterSpacing: "-2px",
              lineHeight: 1.08,
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              SOFTWARE ENGINEER<span style={{ color: "#FF795E" }}>.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center" }}>
              CONTENT CREATOR<span style={{ color: "#FF795E" }}>.</span>
            </div>
          </div>

          <div
            style={{
              marginTop: 24,
              color: "#A6A6A6",
              fontSize: 21,
              letterSpacing: "0.2px",
            }}
          >
            Building. Creating. Exploring.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            color: "#F4F1EA",
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.5px",
          }}
        >
          <span
            style={{
              width: 30,
              height: 2,
              backgroundColor: "#FF795E",
            }}
          />
          ryopakaya.com
        </div>
      </div>

      <div
        style={{
          position: "relative",
          display: "flex",
          width: 390,
          height: 518,
          overflow: "hidden",
          borderRadius: 20,
          backgroundColor: "#292D34",
        }}
      >
        {/* ImageResponse uses its own renderer and requires a plain img element. */}
        <img
          src={portraitSrc}
          alt="Portrait of Ryo Pakaya"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            left: 0,
            height: 7,
            backgroundColor: "#FF795E",
          }}
        />
      </div>
    </div>,
    size,
  );
}
