const icons = {
  upRight: "M5 19 19 5M5 5h14v14",
  down: "M12 3v18m-8-8 8 8 8-8",
  right: "M3 12h18m-8-8 8 8-8 8",
  up: "M12 21V3M4 11l8-8 8 8",
  mail: "M2 4.5h20v15H2z M2 5l10 8 10-8",
  reset: "M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",
  width: "M2 6v12M22 6v12M5 12h14m-3-3 3 3-3 3M8 9l-3 3 3 3",
  menu: "M2 8h20M2 16h20",
  close: "M4 4l16 16M4 20 20 4",
  copy: "M8 8h13v13H8z M4 16H3V3h13v1",
  globe: "M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0",
}
export function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={icons[name]} />
    </svg>
  )
}
export function Flower() {
  return (
    <svg
      viewBox="-20 -20 40 40"
      width="34"
      height="34"
      fill="none"
      stroke="var(--magenta)"
      strokeWidth="3.8"
      aria-hidden="true"
    >
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d="M-19 0H19" transform={`rotate(${i * 30})`} />
      ))}
    </svg>
  )
}
export function Orbit() {
  return (
    <svg
      className="orbit"
      viewBox="-154 -154 308 308"
      fill="none"
      stroke="var(--magenta)"
      strokeWidth="1.15"
      aria-hidden="true"
    >
      {Array.from({ length: 24 }, (_, i) => (
        <ellipse key={i} rx="143" ry="57" transform={`rotate(${i * 7.5})`} />
      ))}
      <circle fill="var(--marigold)" stroke="none" r="15" />
    </svg>
  )
}
export function Dots() {
  return (
    <span className="dots" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  )
}
