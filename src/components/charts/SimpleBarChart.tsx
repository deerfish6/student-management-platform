type Datum = { label: string; value: number };

export default function SimpleBarChart({ data, height = 200 }: { data: Datum[]; height?: number }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const width = 40 * data.length + 40;
  const padding = 20;
  const barWidth = 24;
  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
      <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#ddd" />
      {data.map((d, i) => {
        const h = ((height - padding * 2) * d.value) / max;
        const x = padding + 20 + i * 40;
        const y = height - padding - h;
        return (
          <g key={d.label}>
            <rect x={x} y={y} width={barWidth} height={h} fill="#1677ff" rx={4} />
            <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" fontSize="10">
              {d.value}%
            </text>
            <text x={x + barWidth / 2} y={height - padding + 12} textAnchor="middle" fontSize="10">
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
