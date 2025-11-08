"use client";

import Card from "./Card";
import StatusBadge from "./StatusBadge";
import { TrendSparkline } from "./TrendSparkline";

interface TelemetryCardProps {
  label: string;
  value: number | string;
  unit?: string;
  status?: "ok" | "warn" | "critical" | "info";
  trend?: number[]; // optional array for sparkline
}

export default function TelemetryCard({
  label,
  value,
  unit,
  status = "info",
  trend,
}: TelemetryCardProps) {
  return (
    <Card title={label}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-3xl font-bold text-slate-700">
            {value}
            {unit && <span className="text-lg ml-1">{unit}</span>}
          </p>
        </div>
        <StatusBadge label={status.toUpperCase()} variant={status} />
      </div>

      {trend && trend.length > 0 && (
        <div className="mt-3">
          <TrendSparkline data={trend} />
        </div>
      )}
    </Card>
  );
}
