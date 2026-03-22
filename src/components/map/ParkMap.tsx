"use client";

import { useEffect, useState } from "react";
import { Zone, Vehicle, IoTNode } from "@/lib/types";

interface ParkMapProps {
  zones: Zone[];
  vehicles?: Vehicle[];
  nodes?: IoTNode[];
  showHeatmap?: boolean;
  height?: string;
}

export default function ParkMap({
  zones,
  vehicles = [],
  nodes = [],
  showHeatmap = false,
  height = "400px",
}: ParkMapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        style={{ height }}
        className="bg-slate-100 rounded-xl animate-pulse flex items-center justify-center"
      >
        <p className="text-slate-400 text-sm">Loading map...</p>
      </div>
    );
  }

  return <ParkMapInner zones={zones} vehicles={vehicles} nodes={nodes} showHeatmap={showHeatmap} height={height} />;
}

function ParkMapInner({
  zones,
  vehicles,
  nodes,
  showHeatmap,
  height,
}: ParkMapProps) {
  const [L, setL] = useState<typeof import("leaflet") | null>(null);
  const [Components, setComponents] = useState<{
    MapContainer: typeof import("react-leaflet").MapContainer;
    TileLayer: typeof import("react-leaflet").TileLayer;
    Circle: typeof import("react-leaflet").Circle;
    Marker: typeof import("react-leaflet").Marker;
    Popup: typeof import("react-leaflet").Popup;
    Tooltip: typeof import("react-leaflet").Tooltip;
  } | null>(null);

  useEffect(() => {
    Promise.all([import("leaflet"), import("react-leaflet")]).then(
      ([leaflet, rl]) => {
        setL(leaflet.default || leaflet);
        setComponents({
          MapContainer: rl.MapContainer,
          TileLayer: rl.TileLayer,
          Circle: rl.Circle,
          Marker: rl.Marker,
          Popup: rl.Popup,
          Tooltip: rl.Tooltip,
        });
      }
    );
  }, []);

  if (!L || !Components) {
    return (
      <div
        style={{ height }}
        className="bg-slate-100 rounded-xl animate-pulse flex items-center justify-center"
      >
        <p className="text-slate-400 text-sm">Loading map...</p>
      </div>
    );
  }

  const { MapContainer, TileLayer, Circle, Marker, Popup, Tooltip } = Components;

  const vehicleIcon = L.divIcon({
    html: `<div style="background:#0ea5e9;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-size:14px;border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);">🚙</div>`,
    className: "",
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });

  const nodeIcon = (status: string) =>
    L.divIcon({
      html: `<div style="background:${
        status === "online" ? "#22c55e" : status === "warning" ? "#eab308" : "#94a3b8"
      };width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-size:10px;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.25);">📡</div>`,
      className: "",
      iconSize: [22, 22],
      iconAnchor: [11, 11],
    });

  return (
    <div style={{ height }} className="rounded-xl overflow-hidden border border-slate-200">
      <MapContainer
        center={[26.02, 76.5]}
        zoom={13}
        style={{ width: "100%", height: "100%" }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {/* Zones */}
        {zones.map((zone) => (
          <Circle
            key={zone.id}
            center={zone.center}
            radius={zone.radius}
            pathOptions={{
              color: zone.color,
              fillColor: zone.color,
              fillOpacity: showHeatmap
                ? 0.15 + (zone.animalCount / 15) * 0.35
                : zone.active
                ? 0.15
                : 0.05,
              weight: 2,
              dashArray: zone.active ? undefined : "5,5",
            }}
          >
            <Tooltip permanent direction="center" className="!bg-transparent !border-0 !shadow-none !text-xs !font-bold" offset={[0, 0]}>
              <span style={{ color: zone.color }}>{zone.name}</span>
            </Tooltip>
            <Popup>
              <div className="text-sm">
                <strong>{zone.name}</strong>
                <br />
                Animals detected: {zone.animalCount}
                <br />
                Status: {zone.active ? "Active" : "Inactive"}
              </div>
            </Popup>
          </Circle>
        ))}

        {/* Vehicles */}
        {vehicles!.map((v) => (
          <Marker key={v.id} position={[v.lat, v.lng]} icon={vehicleIcon}>
            <Popup>
              <div className="text-sm">
                <strong>{v.name}</strong>
                <br />
                Zone: {v.zone}
                <br />
                Passengers: {v.passengers}/{v.capacity}
              </div>
            </Popup>
          </Marker>
        ))}

        {/* IoT Nodes */}
        {nodes!.map((n) => (
          <Marker key={n.id} position={[n.lat, n.lng]} icon={nodeIcon(n.status)}>
            <Popup>
              <div className="text-sm">
                <strong>{n.name}</strong>
                <br />
                Battery: {n.battery}% | Signal: {n.signal}%
                <br />
                Detections: {n.detections}
                <br />
                Status: {n.status}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
