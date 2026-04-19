"use client";

import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";

const INK = "#1F3A2E";
const PAPER = "#EFE8D6";
const AMBER = "#B5651D";

// Simplified, stylised UK silhouette (rough outline, looks right, no real geography claim).
const UK_PATH =
  "M300,60 L320,50 L340,70 L360,80 L355,110 L380,130 L360,150 L380,175 L365,200 L385,215 L370,240 L395,270 L380,300 L395,330 L380,360 L360,380 L375,405 L355,430 L330,440 L305,435 L285,450 L265,440 L275,415 L255,400 L240,415 L220,410 L230,385 L210,370 L190,380 L175,365 L185,335 L170,310 L185,285 L175,260 L195,240 L180,215 L200,195 L195,170 L220,160 L215,135 L235,120 L230,95 L255,85 L275,95 L285,75 Z";

// Pin A (approx Manchester-ish upper-left inside the path), Pin B (approx London-ish lower-right)
const PIN_A = { x: 240, y: 235 };
const PIN_B = { x: 340, y: 345 };

// Curved path between them (a quadratic bezier arc above the straight line)
const CURVE_CTRL = { x: 270, y: 180 };
const CURVE_D = `M${PIN_A.x},${PIN_A.y} Q${CURVE_CTRL.x},${CURVE_CTRL.y} ${PIN_B.x},${PIN_B.y}`;

// Quadratic bezier interpolation for envelope position along the curve.
function bezierPoint(t: number) {
  const mt = 1 - t;
  const x = mt * mt * PIN_A.x + 2 * mt * t * CURVE_CTRL.x + t * t * PIN_B.x;
  const y = mt * mt * PIN_A.y + 2 * mt * t * CURVE_CTRL.y + t * t * PIN_B.y;
  return { x, y };
}

function Pin({
  cx,
  cy,
  drop,
}: {
  cx: number;
  cy: number;
  drop: number; // 0-1
}) {
  const dy = interpolate(drop, [0, 1], [-60, 0]);
  const opacity = interpolate(drop, [0, 0.2, 1], [0, 1, 1]);
  return (
    <g transform={`translate(${cx}, ${cy + dy})`} opacity={opacity}>
      <path
        d="M0,-18 C-10,-18 -14,-10 -14,-4 C-14,6 0,18 0,18 C0,18 14,6 14,-4 C14,-10 10,-18 0,-18 Z"
        fill={AMBER}
        stroke={INK}
        strokeWidth={1.5}
      />
      <circle cx={0} cy={-4} r={4} fill={PAPER} />
    </g>
  );
}

function Envelope({ x, y, opened }: { x: number; y: number; opened: number }) {
  // opened: 0 closed, 1 open flap
  const flapAngle = interpolate(opened, [0, 1], [0, -160]);
  return (
    <g transform={`translate(${x - 18}, ${y - 12})`}>
      <rect
        x={0}
        y={0}
        width={36}
        height={24}
        rx={1.5}
        fill={PAPER}
        stroke={INK}
        strokeWidth={1.2}
      />
      {/* Body seams */}
      <path d="M0,24 L18,10 L36,24" stroke={INK} strokeWidth={1} fill="none" />
      {/* Flap (rotates) */}
      <g
        transform={`rotate(${flapAngle} 18 0)`}
        style={{ transformOrigin: "18px 0px" }}
      >
        <path
          d="M0,0 L18,14 L36,0 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth={1.2}
        />
      </g>
      {/* Wax seal */}
      <circle cx={18} cy={0} r={2.5} fill={AMBER} />
    </g>
  );
}

export const LichenDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Timeline (total 270 frames @ 30fps = 9s):
  // 0-30   : paper settles, UK draws in
  // 30-60  : pin A drops
  // 60-90  : pin B drops
  // 90-120 : curved line draws
  // 120-180: envelope traverses curve
  // 180-200: envelope opens
  // 200-245: note text reveals line-by-line
  // 245-270: fade back to map

  // UK silhouette draw
  const ukDraw = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pin springs
  const pinA = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, stiffness: 100 },
  });
  const pinB = spring({
    frame: frame - 60,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  // Curve draw
  const curveT = interpolate(frame, [90, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Envelope travel 120->180
  const travelT = interpolate(frame, [120, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const envPos = bezierPoint(travelT);

  // Envelope open 180-200
  const opened = interpolate(frame, [180, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Note opacity 200-220
  const noteOpacity = interpolate(frame, [200, 215], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade-out of note 245-270, fade map back
  const noteFadeOut = interpolate(frame, [245, 270], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mapOpacity = interpolate(frame, [200, 220, 245, 270], [1, 0.25, 0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Compute SVG dash length approximation (cheap: use a big number)
  const curveDashLen = 900;

  const noteLines = [
    "Dear stranger,",
    "Manchester has been grey",
    "for eleven days.",
    "How is your week?",
  ];

  return (
    <AbsoluteFill style={{ background: PAPER, overflow: "hidden" }}>
      {/* Paper texture vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(31,58,46,0.00) 60%, rgba(31,58,46,0.10) 100%)",
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill style={{ opacity: mapOpacity }}>
        <svg
          viewBox="0 0 600 500"
          width={width}
          height={height}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* UK silhouette */}
          <path
            d={UK_PATH}
            fill="rgba(31,58,46,0.06)"
            stroke={INK}
            strokeWidth={1.5}
            strokeDasharray={2000}
            strokeDashoffset={(1 - ukDraw) * 2000}
            style={{ transition: "none" }}
          />

          {/* Curved connecting line */}
          <path
            d={CURVE_D}
            fill="none"
            stroke={INK}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeDasharray={`${curveDashLen} ${curveDashLen}`}
            strokeDashoffset={(1 - curveT) * curveDashLen}
            opacity={0.7}
          />

          {/* Pins */}
          <Pin cx={PIN_A.x} cy={PIN_A.y} drop={pinA} />
          <Pin cx={PIN_B.x} cy={PIN_B.y} drop={pinB} />

          {/* Envelope travelling */}
          {frame >= 120 && frame < 205 && (
            <Envelope x={envPos.x} y={envPos.y} opened={opened} />
          )}

          {/* City labels */}
          <g
            fill={INK}
            fontSize={10}
            fontFamily="var(--font-inter), sans-serif"
            opacity={interpolate(frame, [60, 90], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          >
            <text x={PIN_A.x - 38} y={PIN_A.y - 22}>
              Manchester
            </text>
            <text x={PIN_B.x + 10} y={PIN_B.y + 4}>
              London
            </text>
          </g>
        </svg>
      </AbsoluteFill>

      {/* The handwritten note overlay */}
      <Sequence from={195} durationInFrames={80}>
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: noteOpacity * noteFadeOut,
          }}
        >
          <div
            style={{
              width: "72%",
              maxWidth: 560,
              padding: "36px 40px",
              background: "#F7F1DF",
              border: `1px solid rgba(31,58,46,0.25)`,
              boxShadow:
                "0 20px 40px rgba(31,58,46,0.12), 0 2px 6px rgba(31,58,46,0.08)",
              transform: "rotate(-1.2deg)",
              color: INK,
              fontFamily: 'Georgia, "Iowan Old Style", serif',
              fontStyle: "italic",
              fontSize: 26,
              lineHeight: 1.45,
            }}
          >
            {noteLines.map((line, i) => {
              const start = 205 + i * 10;
              const lineOpacity = interpolate(frame, [start, start + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div key={i} style={{ opacity: lineOpacity, marginBottom: 6 }}>
                  {line}
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
