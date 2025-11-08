"use client";

import { useState } from "react";
import Card from "./Card";

interface GPSInputFormProps {
  onSendTarget: (payload: { lat: number; lon: number; label?: string }) => void;
}

export default function GPSInputForm({ onSendTarget }: GPSInputFormProps) {
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");
  const [label, setLabel] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const latNum = parseFloat(lat);
    const lonNum = parseFloat(lon);

    if (isNaN(latNum) || isNaN(lonNum)) {
      alert("Please enter valid numeric coordinates");
      return;
    }

    onSendTarget({ lat: latNum, lon: lonNum, label: label || undefined });

    // Optional: reset form
    setLat("");
    setLon("");
    setLabel("");
  };

  return (
    <Card title="Set Target GPS">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="flex flex-col">
          <label className="text-sm text-slate-600 mb-1">Latitude</label>
          <input
            type="number"
            step="0.00001"
            value={lat}
            onChange={(e) => setLat(e.target.value)}
            placeholder="e.g., 6.9271"
            className="border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-slate-600 mb-1">Longitude</label>
          <input
            type="number"
            step="0.00001"
            value={lon}
            onChange={(e) => setLon(e.target.value)}
            placeholder="e.g., 79.8612"
            className="border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-slate-600 mb-1">Label (Optional)</label>
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="e.g., Fire Site 1"
            className="border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button
          type="submit"
          className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md py-2 transition"
        >
          Send Target
        </button>
      </form>
    </Card>
  );
}
