"use client";

import Card from "./Card";

interface MapCardProps {
  robotName: string;
  currentCoord: { lat: number; lon: number };
  targetCoord?: { lat: number; lon: number };
}

export default function MapCard({ robotName, currentCoord, targetCoord }: MapCardProps) {
  // For now, using Google Maps Static API placeholder
  const mapUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${currentCoord.lat},${currentCoord.lon}&zoom=15&size=300x200&markers=color:blue%7Clabel:C%7C${currentCoord.lat},${currentCoord.lon}${targetCoord ? `&markers=color:red%7Clabel:T%7C${targetCoord.lat},${targetCoord.lon}` : ""}&key=YOUR_API_KEY`;

  return (
    <Card title={`${robotName} Map`}>
      <div className="flex flex-col items-center">
        {/*
          Replace src with mapUrl if you have a Google Maps API key.
          For demo, using placeholder image.
        */}
        <img
          src="https://via.placeholder.com/300x200?text=Map+Placeholder"
          alt="Robot Map"
          className="w-full h-48 object-cover rounded-md border border-slate-200"
        />

        {targetCoord && (
          <p className="mt-2 text-slate-600 text-sm">
            Target: {targetCoord.lat.toFixed(5)}, {targetCoord.lon.toFixed(5)}
          </p>
        )}
      </div>
    </Card>
  );
}
