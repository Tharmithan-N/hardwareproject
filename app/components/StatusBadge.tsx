"use client";

interface StatusBadgeProps {
  label: string;
  variant?: "ok" | "warn" | "critical" | "info";
  className?: string;
}

export default function StatusBadge({
  label,
  variant = "info",
  className,
}: StatusBadgeProps) {
  let colors = "";

  switch (variant) {
    case "ok":
      colors = "bg-green-100 text-green-800";
      break;
    case "warn":
      colors = "bg-yellow-100 text-yellow-800";
      break;
    case "critical":
      colors = "bg-red-100 text-red-800";
      break;
    case "info":
    default:
      colors = "bg-slate-100 text-slate-800";
  }

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${colors} ${className}`}
    >
      {label}
    </span>
  );
}
