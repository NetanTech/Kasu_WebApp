interface ScoreGaugeProps {
  value: number;
  max?: number;
  /** Outer width/height in px. */
  size?: number;
  strokeWidth?: number;
  /** Arc length in degrees. 270 = open ring, 180 = semicircle, 360 = full ring. */
  sweep?: number;
  label?: string;
}

// Angles are in SVG space: 0deg = 3 o'clock, increasing clockwise.
function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export function ScoreGauge({
  value,
  max = 100,
  size = 150,
  strokeWidth = 12,
  sweep = 180,
  label = "out of 100",
}: ScoreGaugeProps) {
  const c = size / 2;
  const r = c - strokeWidth / 2;

  // Center the gap at the bottom of the circle (6 o'clock = 90deg).
  const start = 90 + (360 - sweep) / 2;
  const end = start + sweep;

  const a = polar(c, c, r, start);
  const b = polar(c, c, r, end);
  const largeArc = sweep > 180 ? 1 : 0;
  const d = `M ${a.x} ${a.y} A ${r} ${r} 0 ${largeArc} 1 ${b.x} ${b.y}`;

  const pct = Math.min(Math.max(value / max, 0), 1) * 100;

  return (
    <div
      className="relative"
      style={{ width: size, height: "100px" }}
      role="meter"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <svg width={size} height={"120px"} viewBox={`0 0 ${size} ${size}`}>
        {/* Track */}
        <path
          d={d}
          fill="none"
          className="stroke-blue-50"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {/* Progress: pathLength=100 lets dasharray work in percent */}
        <path
          d={d}
          fill="none"
          className="stroke-blue-500 transition-[stroke-dasharray] duration-700 ease-out"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${pct} 100`}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-semibold leading-none text-grey-800">
          {value}
        </span>
        <span className="mt-1 text-xs text-grey-300">{label}</span>
      </div>
    </div>
  );
}

export default ScoreGauge;
