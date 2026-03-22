export type UserRole = "visitor" | "admin";

export interface SafariSlot {
  id: string;
  time: string;
  date: string;
  zone: string;
  vehicle: string;
  seatsAvailable: number;
  totalSeats: number;
  price: number;
  recommended?: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "alert" | "info" | "warning" | "success";
  time: string;
  read: boolean;
  icon: string;
}

export interface IoTNode {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  battery: number;
  signal: number;
  detections: number;
  status: "online" | "offline" | "warning";
  lastPing: string;
}

export interface AnimalSighting {
  id: string;
  animal: string;
  zone: string;
  time: string;
  confidence: number;
  nodeId: string;
}

export interface SecurityAlert {
  id: string;
  type: "poaching" | "unknown_vehicle" | "restricted_zone" | "perimeter";
  title: string;
  description: string;
  severity: "critical" | "high" | "medium" | "low";
  time: string;
  zone: string;
  resolved: boolean;
}

export interface Vehicle {
  id: string;
  name: string;
  zone: string;
  lat: number;
  lng: number;
  passengers: number;
  capacity: number;
  status: "active" | "idle" | "maintenance";
}

export interface Zone {
  id: string;
  name: string;
  color: string;
  center: [number, number];
  radius: number;
  active: boolean;
  animalCount: number;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
}
