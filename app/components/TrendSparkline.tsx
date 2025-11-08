interface TrendSparklineProps {
  data: number[];
  width?: number;
  height?: number;
}

export function TrendSparkline({ data, width = 100, height = 30 }: TrendSparklineProps) {
  if (data.length === 0) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const points = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((d - min) / (max - min || 1)) * height;
      return `${x},${y}`;
    })
    .join(" ");

  return <svg width={width} height={height}><polyline fill="none" stroke="#3b82f6" strokeWidth={2} points={points} /></svg>;
}
