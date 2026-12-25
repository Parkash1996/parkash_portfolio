import { ImageResponse } from "next/og"
import { person } from "@/content/site"
export function share(title: string) {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 54,
        background: "#EDF2F1",
        color: "#0C2B2E",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          border: "2px solid #0C2B2E",
          background: "white",
          padding: 58,
        }}
      >
        <div style={{ display: "flex", gap: 12 }}>
          {["#C81D5E", "#FFB21A", "#C9D8D6"].map((color) => (
            <div
              key={color}
              style={{ backgroundColor: color, width: 21, height: 21, borderRadius: 24 }}
            />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 16 ? 88 : 108,
            letterSpacing: "-0.055em",
          }}
        >
          {title}
          <span style={{ color: "#C81D5E" }}>.</span>
        </div>
        <div style={{ display: "flex", fontSize: 33 }}>
          {title === person.name ? person.role : person.name}
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  )
}
