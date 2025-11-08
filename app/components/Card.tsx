"use client";

import { ReactNode } from "react";

interface CardProps {
  title?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Card({ title, actions, children, className }: CardProps) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border border-slate-200 p-5 transition hover:shadow-md ${className ?? ""}`}
    >
      {(title || actions) && (
        <div className="flex items-center justify-between mb-4">
          {title && <h3 className="text-lg font-semibold text-slate-700">{title}</h3>}
          {actions && <div>{actions}</div>}
        </div>
      )}
      <div className="text-slate-700">{children}</div>
    </div>
  );
}
