"use client";

import Card from "./Card";

interface ControlsPanelProps {
  robotId: string;
  onCommand: (robotId: string, command: "start" | "pause" | "stop" | "return") => void;
}

export default function ControlsPanel({ robotId, onCommand }: ControlsPanelProps) {
  return (
    <Card title="Robot Controls">
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => onCommand(robotId, "start")}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-md py-2 transition"
        >
          Start
        </button>

        <button
          onClick={() => onCommand(robotId, "pause")}
          className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-md py-2 transition"
        >
          Pause
        </button>

        <button
          onClick={() => onCommand(robotId, "stop")}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md py-2 transition"
        >
          Stop
        </button>

        <button
          onClick={() => onCommand(robotId, "return")}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md py-2 transition"
        >
          Return Home
        </button>
      </div>
    </Card>
  );
}
