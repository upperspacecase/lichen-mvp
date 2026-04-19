"use client";

import { Player } from "@remotion/player";
import { LichenDemo } from "@/remotion/LichenDemo";

export default function DemoPlayerInner() {
  return (
    <Player
      component={LichenDemo}
      durationInFrames={270}
      fps={30}
      compositionWidth={600}
      compositionHeight={500}
      autoPlay
      loop
      controls={false}
      clickToPlay={false}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
