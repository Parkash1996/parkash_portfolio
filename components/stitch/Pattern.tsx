import { copy } from "@/content/site"

const colors = ["#C81D5E", "#FFB21A", "#0C2B2E", "#C9D8D6"]
export function Pattern({ seed }: { seed: string }) {
  let key = 37
  for (const c of seed) key = (key * 31 + c.charCodeAt(0)) >>> 0
  const size = 82 + (key % 46)
  const [a, b, c, d] = colors.map((_, i) => colors[(i + key) % 4])
  const id = "tiles-" + seed
  return (
    <svg aria-hidden="true" width="100%" height="100%" className="tiles">
      <defs>
        <pattern
          id={id}
          width={size}
          height={size}
          patternUnits="userSpaceOnUse"
          viewBox="-50 -50 100 100"
        >
          {[0, 90, 180, 270].map((n) => (
            <g key={n} transform={`rotate(${n})`}>
              <path d="M0 -49 11 -32 0 -15 -11 -32Z" fill={a} />
              <path d="M14 -15 16 -36 36 -16Z" fill={b} />
              <path d="M27 -42 42 -27 42 -42Z" fill={c} />
              <path d="M0 -28 4 -32 0 -36 -4 -32Z" fill="white" />
              <path
                d="M0 -49 49 0"
                stroke={c}
                strokeWidth="2"
                strokeDasharray="4 4"
                fill="none"
              />
            </g>
          ))}
          <path d="M0 -14 14 0 0 14 -14 0Z" fill={d} />
          <path d="M0 -7 7 0 0 7 -7 0Z" fill={b} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
export function StitchPlaceholder({
  slug,
  name,
  kind,
}: {
  slug: string
  name: string
  kind: string
}) {
  return (
    <div className="placeholder">
      <Pattern seed={slug + "-" + kind} />
      <div>
        <strong className="display">{name}</strong>
        {copy.placeholder}
      </div>
    </div>
  )
}
