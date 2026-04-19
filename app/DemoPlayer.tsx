"use client";

import dynamic from "next/dynamic";

const DemoPlayerInner = dynamic(() => import("./DemoPlayerInner"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#1F3A2E",
        opacity: 0.5,
        fontSize: 14,
      }}
    >
      Loading letter…
    </div>
  ),
});

export default function DemoPlayer() {
  return <DemoPlayerInner />;
}
