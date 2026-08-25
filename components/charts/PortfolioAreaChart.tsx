"use client";

import { useEffect, useRef, useState } from "react";
import { formatCurrency } from "@/lib/format";
import type { PortfolioPoint } from "@/lib/mock-data";

const HEIGHT = 260;
const PAD = { left: 46, right: 16, top: 16, bottom: 28 };
const LINE = "#6d5dfb";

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

export function PortfolioAreaChart({ data }: { data: PortfolioPoint[] }) {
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

  const min = 0;
  const max = Math.ceil(Math.max(...data.map((d) => d.value)) / 5000) * 5000;

  const xFor = (i: number) => PAD.left + (n === 1 ? plotW / 2 : (i / (n - 1)) * plotW);
  const yFor = (v: number) => PAD.top + (1 - (v - min) / (max - min)) * plotH;

  const pts = data.map((d, i) => ({ x: xFor(i), y: yFor(d.value) }));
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
        aria-label={`Portfolio value from ${data[0].label} to ${data[n - 1].label}, currently ${formatCurrency(
          data[n - 1].value,
        )}.`}
        className="touch-none select-none"
      >
        <defs>
          <linearGradient id="pf-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={LINE} stopOpacity="0.28" />
            <stop offset="100%" stopColor={LINE} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Recessive gridlines + y-axis labels */}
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
              {v === 0 ? "0" : formatCurrency(v, { compact: true })}
            </text>
          </g>
        ))}

        {/* x-axis labels */}
        {data.map((d, i) =>
          i % labelStep === 0 || i === n - 1 ? (
            <text
              key={d.label}
              x={xFor(i)}
              y={HEIGHT - 8}
              textAnchor="middle"
              fontSize={11}
              fill="var(--color-ink-muted)"
            >
              {d.label}
            </text>
          ) : null,
        )}

        {/* Area + line */}
        <path d={area} fill="url(#pf-fill)" />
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
        <circle cx={activePt.x} cy={activePt.y} r={5.5} fill="white" stroke={LINE} strokeWidth={2.5} />
      </svg>

      {/* Tooltip */}
      <div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-xl bg-ink px-3 py-1.5 text-center shadow-pop"
        style={{ left: tipLeft, top: activePt.y - 14 }}
      >
        <span className="block text-sm font-bold tabular-nums text-white">
          {formatCurrency(data[active].value, { compact: true })}
        </span>
        <span className="block text-[10px] text-white/60">{data[active].label}</span>
      </div>
    </div>
  );
}
