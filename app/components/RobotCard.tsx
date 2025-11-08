"use client";

import StatusBadge from "./StatusBadge";
import { Battery, MapPin, Clock } from "lucide-react";

interface RobotCardProps {
  id: string;
  name: string;
  status: "idle" | "moving" | "paused" | "error";
  batteryPct: number;
  lastSeen: string;
  coord?: { lat: number; lon: number };
  onClick?: (id: string) => void;
}

export default function RobotCard({
  id,
  name,
  status,
  batteryPct,
  lastSeen,
  coord,
  onClick,
}: RobotCardProps) {
  const getStatusVariant = () => {
    switch (status) {
      case "moving":
        return "ok";
      case "idle":
        return "info";
      case "paused":
        return "warn";
      case "error":
        return "critical";
      default:
        return "info";
    }
  };

  return (
    <div
      onClick={() => onClick && onClick(id)}
      className="cursor-pointer bg-white border border-slate-200 shadow-sm rounded-2xl p-5 hover:shadow-md transition"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-slate-700">{name}</h3>
        <StatusBadge label={status.toUpperCase()} variant={getStatusVariant()} />
      </div>

      <div className="flex items-center gap-3 text-slate-600 mb-2">
        <Battery size={16} />
        <span>{batteryPct}%</span>
      </div>

      {coord && (
        <div className="flex items-center gap-3 text-slate-600 mb-2">
          <MapPin size={16} />
          <span>
            {coord.lat.toFixed(5)}, {coord.lon.toFixed(5)}
          </span>
        </div>
      )}

      <div className="flex items-center gap-3 text-slate-500 text-sm">
        <Clock size={14} />
        <span>Last seen: {new Date(lastSeen).toLocaleTimeString()}</span>
      </div>
    </div>
  );
}
