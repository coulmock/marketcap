"use client";

import { useEffect, useRef, useState } from "react";
import { formatCurrency } from "@/lib/format";

/**
 * Historical price area chart — a price-tuned sibling of PortfolioAreaChart.
 * Unlike the portfolio chart it auto-scales the y-axis to the data range (share
 * prices rarely start at zero) and colours the line green/red by the period's
 * net direction. Dates are formatted with a fixed locale + UTC so the server and
 * client renders match (no hydration mismatch).
 */

const HEIGHT = 260;
const PAD = { left: 56, right: 16, top: 16, bottom: 28 };
const UP = "#17b26a";
const DOWN = "#f04438";

interface PricePoint {
  /** Unix seconds. */
  time: number;
  close: number;
}

/** Catmull-Rom → cubic-bézier smoothing for a soft, continuous curve. */
function smoothPath(points: { x: number; y: number }[]): string {
  if (points.length < 2) return "";
  const d = [`M ${points[0].x} ${points[0].y}`];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d.push(`C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`);
  }
  return d.join(" ");
}

/** Deterministic short date (fixed locale + UTC) so SSR and client agree. */
function formatDay(unixSeconds: number): string {
  return new Date(unixSeconds * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function PriceAreaChart({
  data,
  symbol,
}: {
  data: PricePoint[];
  symbol?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) setWidth(Math.max(320, e.contentRect.width));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const n = data.length;
  const plotW = width - PAD.left - PAD.right;
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  const baseline = PAD.top + plotH;

  const closes = data.map((d) => d.close);
  const rawMin = Math.min(...closes);
  const rawMax = Math.max(...closes);
  // Pad the range a touch so the line never hugs the top/bottom edges.
  const spread = rawMax - rawMin || rawMax * 0.02 || 1;
  const min = rawMin - spread * 0.08;
  const max = rawMax + spread * 0.08;

  const up = closes[n - 1] >= closes[0];
  const LINE = up ? UP : DOWN;
  const gradientId = `price-fill-${up ? "up" : "down"}`;

  const xFor = (i: number) =>
    PAD.left + (n === 1 ? plotW / 2 : (i / (n - 1)) * plotW);
  const yFor = (v: number) => PAD.top + (1 - (v - min) / (max - min)) * plotH;

  const pts = data.map((d, i) => ({ x: xFor(i), y: yFor(d.close) }));
  const line = smoothPath(pts);
  const area = `${line} L ${pts[n - 1].x} ${baseline} L ${pts[0].x} ${baseline} Z`;

  const gridVals = [0, 0.25, 0.5, 0.75, 1].map((t) => min + t * (max - min));
  const labelStep = Math.max(1, Math.ceil(n / 6));

  const active = hover ?? n - 1;
  const activePt = pts[active];
  const tipLeft = Math.min(Math.max(activePt.x, 44), width - 44);

  function handleMove(e: React.PointerEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const t = (e.clientX - rect.left - PAD.left) / plotW;
    setHover(Math.min(n - 1, Math.max(0, Math.round(t * (n - 1)))));
  }

  return (
    <div ref={wrapRef} className="relative w-full">
      <svg
        width={width}
        height={HEIGHT}
        onPointerMove={handleMove}
        onPointerLeave={() => setHover(null)}
        role="img"
        aria-label={`${symbol ? symbol + " price" : "Price"} from ${formatDay(
          data[0].time,
        )} to ${formatDay(data[n - 1].time)}, latest ${formatCurrency(closes[n - 1])}.`}
        className="touch-none select-none"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={LINE} stopOpacity="0.24" />
            <stop offset="100%" stopColor={LINE} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Recessive gridlines + y-axis price labels */}
        {gridVals.map((v) => (
          <g key={v}>
            <line
              x1={PAD.left}
              x2={width - PAD.right}
              y1={yFor(v)}
              y2={yFor(v)}
              stroke="var(--color-border)"
              strokeWidth={1}
            />
            <text
              x={PAD.left - 12}
              y={yFor(v)}
              textAnchor="end"
              dominantBaseline="middle"
              fontSize={11}
              fill="var(--color-ink-muted)"
            >
              {formatCurrency(v, { decimals: 0 })}
            </text>
          </g>
        ))}

        {/* x-axis date labels */}
        {data.map((d, i) =>
          i % labelStep === 0 || i === n - 1 ? (
            <text
              key={d.time}
              x={xFor(i)}
              y={HEIGHT - 8}
              textAnchor="middle"
              fontSize={11}
              fill="var(--color-ink-muted)"
            >
              {formatDay(d.time)}
            </text>
          ) : null,
        )}

        {/* Area + line */}
        <path d={area} fill={`url(#${gradientId})`} />
        <path
          d={line}
          fill="none"
          stroke={LINE}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Hover crosshair + marker */}
        <line
          x1={activePt.x}
          x2={activePt.x}
          y1={PAD.top}
          y2={baseline}
          stroke={LINE}
          strokeOpacity={0.35}
          strokeWidth={1}
          strokeDasharray="4 4"
        />
        <circle
          cx={activePt.x}
          cy={activePt.y}
          r={5.5}
          fill="white"
          stroke={LINE}
          strokeWidth={2.5}
        />
      </svg>

      {/* Tooltip */}
      <div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-xl bg-ink px-3 py-1.5 text-center shadow-pop"
        style={{ left: tipLeft, top: activePt.y - 14 }}
      >
        <span className="block text-sm font-bold tabular-nums text-white">
          {formatCurrency(closes[active])}
        </span>
        <span className="block text-[10px] text-white/60">
          {formatDay(data[active].time)}
        </span>
      </div>
    </div>
  );
}
