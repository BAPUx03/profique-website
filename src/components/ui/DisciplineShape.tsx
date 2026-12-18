import type { Service } from "@/content/types";

const SQUARES = [0, 1, 2, 3].flatMap((row) => [0, 1, 2, 3].map((column) => ({ row, column })));
const FILLED = new Set(["0-1", "1-2", "2-0", "2-3", "3-1"]);

/** Abstract geometry for the discipline cards. Inherits its main colour from the card. */
export function DisciplineShape({ shape, className = "" }: { shape: Service["shape"]; className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={className}>
      {shape === "rings" ? (
        <g stroke="currentColor" strokeWidth="2">
          {[5, 4, 3, 2, 1].map((ring) => (
            <ellipse key={ring} cx="200" cy={90 + ring * 44} rx="170" ry="62" />
          ))}
          <ellipse cx="200" cy="90" rx="170" ry="62" fill="var(--brand-lime)" stroke="none" />
        </g>
      ) : null}
      {shape === "split" ? (
        <g fill="currentColor">
          <path d="M190 30a160 160 0 0 0 0 320Z" />
          <path d="M214 54a160 160 0 0 1 0 320Z" fill="var(--brand-lime)" />
        </g>
      ) : null}
      {shape === "grid"
        ? SQUARES.map(({ row, column }) => (
            <rect
              key={`${row}-${column}`}
              x={24 + column * 92}
              y={24 + row * 92}
              width="76"
              height="76"
              rx="20"
              stroke="currentColor"
              strokeWidth="2"
              fill={FILLED.has(`${row}-${column}`) ? "currentColor" : "none"}
            />
          ))
        : null}
      {shape === "pills" ? (
        <g stroke="currentColor" strokeWidth="2">
          {[0, 1, 2, 3, 4].map((pill) => (
            <rect
              key={pill}
              x={20 + (pill % 2) * 70}
              y={20 + pill * 68}
              width="290"
              height="84"
              rx="42"
              fill={pill % 2 === 0 ? "currentColor" : "var(--brand-lime)"}
            />
          ))}
        </g>
      ) : null}
    </svg>
  );
}
