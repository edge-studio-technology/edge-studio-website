type ProofArtVariant = 'origin' | 'time' | 'integrity';

const width = 320;
const height = 200;
const gridStep = 20;
const gridX = Array.from(
  { length: width / gridStep - 1 },
  (_, i) => (i + 1) * gridStep,
);
const gridY = Array.from(
  { length: height / gridStep - 1 },
  (_, i) => (i + 1) * gridStep,
);

function Grid() {
  return (
    <g className="stroke-line" strokeWidth="1">
      {gridX.map((x) => (
        <line key={`x${x}`} x1={x} x2={x} y1={0} y2={height} />
      ))}
      {gridY.map((y) => (
        <line key={`y${y}`} x1={0} x2={width} y1={y} y2={y} />
      ))}
    </g>
  );
}

function OriginArt() {
  return (
    <g>
      <rect
        className="fill-accent-soft"
        height="64"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.5"
        width="72"
        x="40"
        y="68"
      />
      <rect
        fill="none"
        height="28"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
        width="28"
        x="62"
        y="86"
      />
      {[76, 88, 100, 112, 124].map((y) => (
        <line
          key={y}
          stroke="currentColor"
          strokeWidth="1.5"
          x1="32"
          x2="40"
          y1={y}
          y2={y}
        />
      ))}
      <circle cx="102" cy="78" fill="currentColor" r="3" />
      <polyline
        fill="none"
        points="112,100 150,100 170,60 200,60 220,140 248,140 264,100 290,100"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      {[
        [150, 100],
        [200, 60],
        [248, 140],
      ].map(([cx, cy]) => (
        <circle
          className="fill-core-white"
          cx={cx}
          cy={cy}
          key={`${cx}-${cy}`}
          r="4"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ))}
      <circle
        className="fill-accent-soft"
        cx="290"
        cy="100"
        r="8"
        stroke="currentColor"
        strokeWidth="2"
      />
    </g>
  );
}

function TimeArt() {
  const ticks = [60, 100, 140, 180, 220, 260];
  return (
    <g>
      <polygon
        className="fill-accent-soft"
        points="40,150 40,120 80,110 120,124 160,84 200,96 240,60 280,74 280,150"
      />
      <polyline
        fill="none"
        points="40,120 80,110 120,124 160,84 200,96 240,60 280,74"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <line
        className="stroke-grey-04"
        strokeWidth="1.5"
        x1="40"
        x2="290"
        y1="150"
        y2="150"
      />
      <line
        className="stroke-grey-04"
        strokeWidth="1.5"
        x1="40"
        x2="40"
        y1="40"
        y2="150"
      />
      {ticks.map((x) => (
        <line
          className="stroke-grey-04"
          key={x}
          strokeWidth="1.5"
          x1={x}
          x2={x}
          y1="150"
          y2="157"
        />
      ))}
      <line
        stroke="currentColor"
        strokeDasharray="3 4"
        strokeWidth="1.5"
        x1="240"
        x2="240"
        y1="60"
        y2="150"
      />
      <circle
        cx="240"
        cy="60"
        fill="none"
        r="10"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <circle cx="240" cy="60" fill="currentColor" r="5" />
      <rect fill="currentColor" height="8" rx="2" width="20" x="230" y="162" />
    </g>
  );
}

function IntegrityArt() {
  const blocks = [36, 80, 124, 168, 212, 256];
  return (
    <g>
      <line
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="1.5"
        x1="36"
        x2="284"
        y1="156"
        y2="156"
      />
      {blocks.map((x, i) => (
        <rect
          className={i === 3 ? 'fill-accent-soft' : 'fill-core-white'}
          height="24"
          key={x}
          rx="2"
          stroke="currentColor"
          strokeOpacity={i === 3 ? 1 : 0.55}
          strokeWidth="1.5"
          width="28"
          x={x}
          y="144"
        />
      ))}
      <line
        stroke="currentColor"
        strokeDasharray="3 4"
        strokeWidth="1.5"
        x1="182"
        x2="182"
        y1="144"
        y2="116"
      />
      <circle
        className="fill-accent-soft"
        cx="160"
        cy="76"
        r="42"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="160"
        cy="76"
        fill="none"
        r="33"
        stroke="currentColor"
        strokeDasharray="2 5"
        strokeWidth="1.5"
      />
      <polyline
        fill="none"
        points="143,77 155,89 178,63"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
    </g>
  );
}

export function ProofArt({
  variant,
  className = '',
}: {
  variant: ProofArtVariant;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={`block aspect-[8/5] w-full bg-core-white text-brand-01 ${className}`}
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
      viewBox={`0 0 ${width} ${height}`}
    >
      <Grid />
      {variant === 'origin' && <OriginArt />}
      {variant === 'time' && <TimeArt />}
      {variant === 'integrity' && <IntegrityArt />}
    </svg>
  );
}
