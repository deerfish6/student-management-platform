type Series = { name: string; points: number[]; color?: string };

export default function SimpleLineChart({
  series,
  height = 220,
}: {
  series: Series[];
  height?: number;
}) {
  const maxLen = Math.max(...series.map((s) => s.points.length));
  const maxVal = Math.max(100, ...series.flatMap((s) => s.points));
  const width = 60 * Math.max(3, maxLen) + 40;
  const padding = 24;
  const x = (i: number) => padding + (i * (width - padding * 2)) / (Math.max(1, maxLen - 1));
  const y = (v: number) => {
    const usable = height - padding * 2;
    return padding + usable - (usable * v) / maxVal;
  };

  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
      <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#ddd" />
      <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#eee" />
      {series.map((s, idx) => {
        const color = s.color || ["#1677ff", "#52c41a", "#faad14"][idx % 3];
        const d = s.points.map((v, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(v)}`).join(" ");
        return (
          <g key={s.name}>
            <path d={d} fill="none" stroke={color} strokeWidth={2} />
            {s.points.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={3} fill={color} />
            ))}
          </g>
        );
      })}
      {Array.from({ length: maxLen }).map((_, i) => (
        <text key={i} x={x(i)} y={height - padding + 12} textAnchor="middle" fontSize="10">
          第{i + 1}次
        </text>
      ))}
    </svg>
  );
}
