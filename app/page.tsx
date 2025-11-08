"use client";

import DashboardGrid from "./components/DashboardGrid";
import RobotCard from "./components/RobotCard";
import TelemetryCard from "./components/TelemetryCard";
import HumanDetectionCard from "./components/HumanDetectionCard";
import GPSInputForm from "./components/GPSInputForm";
import ControlsPanel from "./components/ControlsPanel";
import MapCard from "./components/MapCard";

export default function HomePage() {
  const robots = [
    {
      id: "bot1",
      name: "Autonomous Bot 1",
      status: "moving" as const,
      batteryPct: 87,
      lastSeen: new Date().toISOString(),
      coord: { lat: 6.9271, lon: 79.8612 },
    },
    {
      id: "bot2",
      name: "Autonomous Bot 2",
      status: "idle" as const,
      batteryPct: 52,
      lastSeen: new Date().toISOString(),
      coord: { lat: 6.9275, lon: 79.8620 },
    },
  ];

  const temperatureData = [28, 30, 31, 32, 33, 32, 31];
  const coData = [5, 6, 7, 7, 8, 7, 6];

  const handleSendTarget = (payload: { lat: number; lon: number; label?: string }) => {
    alert(`Target sent:\nLat: ${payload.lat}\nLon: ${payload.lon}\nLabel: ${payload.label || "-"}`);
  };

  const handleCommand = (robotId: string, command: "start" | "pause" | "stop" | "return") => {
    alert(`Command "${command}" sent to robot ${robotId}`);
  };

  const humanData = [
    {
      detected: true,
      confidence: 92.5,
      at: new Date().toISOString(),
      snapshotUrl: "https://via.placeholder.com/150",
    },
    {
      detected: false,
      confidence: 0,
      at: new Date().toISOString(),
    },
  ];

  return (
    <DashboardGrid>
      {/* Robot Cards */}
      {robots.map((robot) => (
        <RobotCard key={robot.id} {...robot} onClick={(id) => alert(`Clicked ${id}`)} />
      ))}

      {/* Telemetry Cards */}
      <TelemetryCard label="Temperature" value={32} unit="°C" status="warn" trend={temperatureData} />
      <TelemetryCard label="Carbon Monoxide" value={7} unit="ppm" status="ok" trend={coData} />
      <TelemetryCard label="Humidity" value="45%" status="info" />

      {/* Human Detection */}
      {humanData.map((data, idx) => (
        <HumanDetectionCard key={idx} {...data} />
      ))}

      {/* GPS Input Form */}
      <GPSInputForm onSendTarget={handleSendTarget} />

      {/* Controls Panel */}
      <ControlsPanel robotId="bot1" onCommand={handleCommand} />

      {/* Map Cards */}
      <MapCard robotName="Autonomous Bot 1" currentCoord={robots[0].coord!} targetCoord={{ lat: 6.928, lon: 79.8625 }} />
      <MapCard robotName="Autonomous Bot 2" currentCoord={robots[1].coord!} />
    </DashboardGrid>
  );
}
