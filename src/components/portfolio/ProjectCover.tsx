const noise = (n: number) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;

/** A spectrogram, like the ones the lung sound model reads. */
function Spectrogram() {
  const columns = 40;
  const rows = 14;
  return (
    <svg viewBox="0 0 400 208" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      {Array.from({ length: columns * rows }, (_, i) => {
        const x = i % columns;
        const y = Math.floor(i / columns);
        const breath = Math.max(0, Math.sin((x / columns) * Math.PI * 4)) ** 1.4;
        const energy = breath * (y / rows) * 1.15 + noise(i) * 0.18;
        const color = energy > 0.75 ? '#fbbf24' : energy > 0.45 ? '#22d3ee' : '#3b82f6';
        return (
          <rect
            key={i}
            x={x * 10}
            y={y * 15}
            width={9}
            height={14}
            fill={color}
            opacity={Math.min(1, 0.08 + energy).toFixed(2)}
          />
        );
      })}
    </svg>
  );
}

/** The back of an eye with a model heatmap over it. */
function Retina() {
  return (
    <svg viewBox="0 0 400 208" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <radialGradient id="eye">
          <stop offset="0" stopColor="#fb923c" />
          <stop offset="0.65" stopColor="#c2410c" />
          <stop offset="1" stopColor="#7c2d12" />
        </radialGradient>
        <radialGradient id="heat">
          <stop offset="0" stopColor="#fde047" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#22d3ee" stopOpacity="0.55" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="104" r="92" fill="url(#eye)" />
      <g fill="none" stroke="#7f1d1d" strokeLinecap="round">
        <path strokeWidth="4" d="M246 100C236 60 196 40 146 52M246 108c-10 44-54 58-102 44" />
        <path strokeWidth="2.5" d="M246 96c10-30 22-40 34-42M246 112c12 26 22 34 32 38" />
        <path
          strokeWidth="2"
          d="M206 58c-10-10-20-14-34-20M202 148c-8 12-18 20-30 24M170 48c-8 12-18 20-32 26"
        />
      </g>
      <circle cx="247" cy="104" r="15" fill="#fed7aa" />
      <circle cx="168" cy="106" r="46" fill="url(#heat)" />
    </svg>
  );
}

/** The model's nine groups: people (S, E, I) and mosquitoes (Sm, Im) in two regions. */
const groups: [x: number, y: number, state: string, region: number, mosquito?: boolean][] = [
  [62, 78, 'S', 1, true],
  [62, 130, 'I', 1, true],
  [140, 50, 'S', 1],
  [140, 104, 'E', 1],
  [140, 158, 'I', 1],
  [270, 78, 'S', 2],
  [270, 130, 'E', 2],
  [336, 78, 'S', 2, true],
  [336, 130, 'I', 2, true],
];

function MalariaModel() {
  const arrow = { markerEnd: 'url(#arrow)' };
  return (
    <svg viewBox="0 0 400 208" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <marker
          id="arrow"
          viewBox="0 0 6 6"
          refX="5"
          refY="3"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M0 0 6 3 0 6z" fill="context-stroke" />
        </marker>
      </defs>
      <circle cx="118" cy="104" r="88" fill="#3b82f6" fillOpacity="0.08" stroke="#1d4ed8" />
      <circle cx="300" cy="104" r="72" fill="#10b981" fillOpacity="0.08" stroke="#047857" />
      <g fill="none" strokeWidth="1.5">
        <g stroke="#64748b" strokeDasharray="1 4" strokeLinecap="round">
          <path d="M84 124 118 56M84 84l34 68M292 84l22 40M314 84l-22 40" />
        </g>
        <g stroke="#94a3b8">
          <path style={arrow} d="M62 89v29" />
          <path style={arrow} d="M140 61v31" />
          <path style={arrow} d="M140 115v31" />
          <path style={arrow} d="M270 89v29" />
          <path style={arrow} d="M336 89v29" />
        </g>
        <g stroke="#22d3ee">
          <path style={arrow} d="M162 46H270V66" />
          <path style={arrow} d="M162 100H222V126H247" />
        </g>
        <g stroke="#3b82f6">
          <path style={arrow} d="M248 78H215V54H163" />
          <path style={arrow} d="M248 134H214V108H163" />
        </g>
        <path stroke="#34d399" style={arrow} d="M162 152C196 130 196 76 163 57" />
        <path stroke="#fbbf24" style={arrow} d="M270 141C262 186 200 186 163 163" />
      </g>
      {groups.map(([x, y, state, region, mosquito]) => (
        <g key={`${x}-${y}`}>
          <rect
            x={x - 22}
            y={y - 11}
            width="44"
            height="22"
            rx="5"
            fill="#0f172a"
            stroke={state === 'I' ? '#fbbf24' : mosquito ? '#34d399' : '#22d3ee'}
          />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="600" fill="#f8fafc">
            {state}
            <tspan dy="3" fontSize="8">
              {region}
              {mosquito && 'm'}
            </tspan>
          </text>
        </g>
      ))}
    </svg>
  );
}

const covers: Record<string, () => React.JSX.Element> = {
  'proyecto-cero-epoc': Spectrogram,
  'diagnostico-oftalmico-cnn': Retina,
  'malaria-epidemiological-model': MalariaModel,
};

/** Drawn covers for projects without a screenshot. */
export function ProjectCover({ id }: { id: string }) {
  const Cover = covers[id];
  if (!Cover) return null;
  return (
    <div
      aria-hidden="true"
      className="h-full bg-slate-950 transition-transform duration-500 group-hover:scale-105"
    >
      <Cover />
    </div>
  );
}
