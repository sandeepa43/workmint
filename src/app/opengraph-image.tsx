import { ImageResponse } from "next/og";

export const alt = "workmint. Free professional tools.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const Image = () =>
  new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#F8F9FC",
        padding: "72px",
      }}
    >
      <div style={{ fontSize: 36, fontWeight: 800, color: "#635BDB" }}>workmint.</div>
      <div style={{ fontSize: 68, fontWeight: 800, color: "#171A2B", lineHeight: 1.05, letterSpacing: -2 }}>
        Your next big move starts here.
      </div>
      <div style={{ fontSize: 28, color: "#5E6478" }}>Free professional tools. No signup for the basics.</div>
    </div>,
    { ...size },
  );

export default Image;
