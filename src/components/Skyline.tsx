// Decorative animated skyline. Pure SVG, no layout shift, aria-hidden.
export default function Skyline({ className = "" }: { className?: string }) {
  const buildings = [
    [0, 90, 46], [52, 140, 38], [96, 70, 52], [154, 170, 42], [202, 110, 36],
    [244, 200, 48], [298, 84, 40], [344, 150, 54], [404, 96, 38], [448, 180, 46],
    [500, 120, 40], [546, 66, 50], [602, 158, 42], [650, 104, 38], [694, 190, 50],
    [750, 88, 40], [796, 138, 46], [848, 76, 38], [892, 166, 52], [950, 112, 42],
  ] as const;
  return (
    <svg viewBox="0 0 1000 220" className={className} aria-hidden="true" preserveAspectRatio="xMidYMax slice">
      {buildings.map(([x, h, w], i) => (
        <g key={i}>
          <rect x={x} y={220 - h} width={w} height={h} fill={i % 3 === 0 ? "#16324c" : "#10263c"} />
          {Array.from({ length: Math.floor(h / 22) }).map((_, r) =>
            Array.from({ length: Math.max(1, Math.floor(w / 14)) }).map((__, c) => (
              <rect key={`${r}-${c}`} className="win" style={{ animationDelay: `${((i * 7 + r * 3 + c) % 10) * 0.35}s` }}
                x={x + 6 + c * 14} y={220 - h + 10 + r * 22} width="7" height="10" fill="#f3dfa0" />
            ))
          )}
        </g>
      ))}
      <rect x="0" y="216" width="1000" height="4" fill="#b98a2f" />
    </svg>
  );
}
