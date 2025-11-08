"use client";

import Card from "./Card";
import StatusBadge from "./StatusBadge";

interface HumanDetectionCardProps {
  detected: boolean;
  confidence?: number; // 0-100%
  at: string; // ISO timestamp
  snapshotUrl?: string; // optional image
}

export default function HumanDetectionCard({
  detected,
  confidence,
  at,
  snapshotUrl,
}: HumanDetectionCardProps) {
  const status = detected ? "critical" : "ok";
  const label = detected ? "Human Detected" : "No Human";

  return (
    <Card title="Human Detection">
      <div className="flex items-center justify-between mb-2">
        <p className="text-slate-700 font-medium">{label}</p>
        <StatusBadge label={status.toUpperCase()} variant={status} />
      </div>

      {confidence !== undefined && (
        <p className="text-slate-600 text-sm mb-2">
          Confidence: {confidence.toFixed(1)}%
        </p>
      )}

      <p className="text-slate-500 text-sm mb-2">
        Timestamp: {new Date(at).toLocaleString()}
      </p>

      {snapshotUrl && (
        <img
          src={snapshotUrl}
          alt="Human Detection Snapshot"
          className="w-full h-32 object-cover rounded-md border border-slate-200"
        />
      )}
    </Card>
  );
}
