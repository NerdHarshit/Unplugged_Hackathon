import {
  SafariSlot,
  Notification,
  IoTNode,
  AnimalSighting,
  SecurityAlert,
  Vehicle,
  Zone,
} from "./types";

// Park center coordinates (Ranthambore-like)
export const PARK_CENTER: [number, number] = [26.02, 76.5];

export const zones: Zone[] = [
  { id: "A", name: "Zone A - Lakeside", color: "#22c55e", center: [26.035, 76.48], radius: 1200, active: true, animalCount: 12 },
  { id: "B", name: "Zone B - Dense Forest", color: "#0ea5e9", center: [26.01, 76.52], radius: 1400, active: true, animalCount: 8 },
  { id: "C", name: "Zone C - Grasslands", color: "#eab308", center: [26.025, 76.46], radius: 1000, active: false, animalCount: 5 },
  { id: "D", name: "Zone D - Hilltop", color: "#f97316", center: [26.005, 76.49], radius: 900, active: true, animalCount: 3 },
];

export const safariSlots: SafariSlot[] = [
  { id: "s1", time: "06:00 AM", date: "2026-03-22", zone: "Zone A", vehicle: "Gypsy G1", seatsAvailable: 4, totalSeats: 6, price: 2500, recommended: true },
  { id: "s2", time: "06:30 AM", date: "2026-03-22", zone: "Zone B", vehicle: "Canter C1", seatsAvailable: 12, totalSeats: 20, price: 1800, recommended: true },
  { id: "s3", time: "07:00 AM", date: "2026-03-22", zone: "Zone A", vehicle: "Gypsy G2", seatsAvailable: 2, totalSeats: 6, price: 2500 },
  { id: "s4", time: "03:00 PM", date: "2026-03-22", zone: "Zone C", vehicle: "Gypsy G3", seatsAvailable: 6, totalSeats: 6, price: 2200 },
  { id: "s5", time: "03:30 PM", date: "2026-03-22", zone: "Zone B", vehicle: "Canter C2", seatsAvailable: 8, totalSeats: 20, price: 1500 },
  { id: "s6", time: "04:00 PM", date: "2026-03-22", zone: "Zone D", vehicle: "Gypsy G4", seatsAvailable: 0, totalSeats: 6, price: 2800 },
];

export const notifications: Notification[] = [
  { id: "n1", title: "Tiger Spotted!", message: "A Bengal tiger has been spotted in Zone B near the waterhole.", type: "alert", time: "2 min ago", read: false, icon: "🐅" },
  { id: "n2", title: "Safari Starting Soon", message: "Your safari in Zone A starts in 1 hour. Please arrive at Gate 1.", type: "info", time: "15 min ago", read: false, icon: "🚙" },
  { id: "n3", title: "Zone C Active", message: "High animal activity detected in Zone C - Grasslands area.", type: "success", time: "32 min ago", read: false, icon: "📍" },
  { id: "n4", title: "Weather Advisory", message: "Light rainfall expected between 4-6 PM. Carry rain gear.", type: "warning", time: "1 hr ago", read: true, icon: "🌧️" },
  { id: "n5", title: "Leopard Sighting", message: "A leopard was spotted resting on a tree branch in Zone D.", type: "alert", time: "2 hrs ago", read: true, icon: "🐆" },
  { id: "n6", title: "Booking Confirmed", message: "Your safari booking for 06:00 AM, Zone A has been confirmed.", type: "success", time: "3 hrs ago", read: true, icon: "✅" },
];

export const iotNodes: IoTNode[] = [
  { id: "N001", name: "Lakeside Cam Alpha", location: "Zone A - North Bank", lat: 26.038, lng: 76.477, battery: 87, signal: 92, detections: 156, status: "online", lastPing: "12s ago" },
  { id: "N002", name: "Forest Node Beta", location: "Zone B - Deep Forest", lat: 26.012, lng: 76.523, battery: 45, signal: 78, detections: 203, status: "online", lastPing: "8s ago" },
  { id: "N003", name: "Grassland Sensor", location: "Zone C - Central", lat: 26.027, lng: 76.458, battery: 12, signal: 34, detections: 89, status: "warning", lastPing: "2m ago" },
  { id: "N004", name: "Hilltop Watchpoint", location: "Zone D - Summit", lat: 26.003, lng: 76.492, battery: 95, signal: 88, detections: 67, status: "online", lastPing: "5s ago" },
  { id: "N005", name: "Waterhole Cam", location: "Zone A - South", lat: 26.032, lng: 76.485, battery: 68, signal: 95, detections: 312, status: "online", lastPing: "3s ago" },
  { id: "N006", name: "Trail Sensor Gamma", location: "Zone B - Trail 3", lat: 26.008, lng: 76.515, battery: 0, signal: 0, detections: 145, status: "offline", lastPing: "4h ago" },
  { id: "N007", name: "Perimeter Node East", location: "Zone C - East Gate", lat: 26.022, lng: 76.47, battery: 73, signal: 81, detections: 54, status: "online", lastPing: "15s ago" },
  { id: "N008", name: "River Crossing Cam", location: "Zone A - River", lat: 26.04, lng: 76.49, battery: 56, signal: 70, detections: 178, status: "online", lastPing: "20s ago" },
];

export const animalSightings: AnimalSighting[] = [
  { id: "a1", animal: "Bengal Tiger", zone: "Zone B", time: "06:12 AM", confidence: 96, nodeId: "N002" },
  { id: "a2", animal: "Spotted Deer", zone: "Zone A", time: "06:25 AM", confidence: 99, nodeId: "N001" },
  { id: "a3", animal: "Wild Boar", zone: "Zone C", time: "06:40 AM", confidence: 88, nodeId: "N003" },
  { id: "a4", animal: "Leopard", zone: "Zone D", time: "07:05 AM", confidence: 91, nodeId: "N004" },
  { id: "a5", animal: "Sambar Deer", zone: "Zone A", time: "07:18 AM", confidence: 97, nodeId: "N005" },
  { id: "a6", animal: "Sloth Bear", zone: "Zone B", time: "07:30 AM", confidence: 85, nodeId: "N002" },
  { id: "a7", animal: "Indian Peafowl", zone: "Zone C", time: "07:48 AM", confidence: 94, nodeId: "N007" },
  { id: "a8", animal: "Marsh Crocodile", zone: "Zone A", time: "08:02 AM", confidence: 92, nodeId: "N008" },
];

export const vehicles: Vehicle[] = [
  { id: "v1", name: "Gypsy G1", zone: "Zone A", lat: 26.034, lng: 76.482, passengers: 5, capacity: 6, status: "active" },
  { id: "v2", name: "Canter C1", zone: "Zone B", lat: 26.013, lng: 76.518, passengers: 16, capacity: 20, status: "active" },
  { id: "v3", name: "Gypsy G2", zone: "Zone A", lat: 26.037, lng: 76.476, passengers: 4, capacity: 6, status: "active" },
  { id: "v4", name: "Gypsy G3", zone: "Zone C", lat: 26.024, lng: 76.462, passengers: 0, capacity: 6, status: "idle" },
  { id: "v5", name: "Canter C2", zone: "Zone D", lat: 26.006, lng: 76.488, passengers: 0, capacity: 20, status: "maintenance" },
];

export const securityAlerts: SecurityAlert[] = [
  { id: "sec1", type: "poaching", title: "Suspicious Activity Detected", description: "Unusual human movement detected near Zone B perimeter during restricted hours.", severity: "critical", time: "10 min ago", zone: "Zone B", resolved: false },
  { id: "sec2", type: "unknown_vehicle", title: "Unregistered Vehicle", description: "Unknown vehicle detected near East Gate entrance. License plate not in database.", severity: "high", time: "25 min ago", zone: "Zone C", resolved: false },
  { id: "sec3", type: "restricted_zone", title: "Restricted Zone Entry", description: "Personnel entered breeding zone without authorization.", severity: "medium", time: "1 hr ago", zone: "Zone D", resolved: false },
  { id: "sec4", type: "perimeter", title: "Fence Sensor Triggered", description: "Perimeter breach detected at Section 7. Possible wildlife crossing.", severity: "low", time: "2 hrs ago", zone: "Zone A", resolved: true },
  { id: "sec5", type: "poaching", title: "Snare Detected", description: "Camera trap detected possible wire snare near Trail 5.", severity: "critical", time: "3 hrs ago", zone: "Zone B", resolved: true },
];

// Chart data
export const sightingsPerZone = [
  { zone: "Zone A", sightings: 45, animals: 12 },
  { zone: "Zone B", sightings: 38, animals: 8 },
  { zone: "Zone C", sightings: 22, animals: 5 },
  { zone: "Zone D", sightings: 15, animals: 3 },
];

export const visitorTraffic = [
  { day: "Mon", visitors: 120, safaris: 8 },
  { day: "Tue", visitors: 145, safaris: 10 },
  { day: "Wed", visitors: 98, safaris: 7 },
  { day: "Thu", visitors: 167, safaris: 12 },
  { day: "Fri", visitors: 189, safaris: 14 },
  { day: "Sat", visitors: 234, safaris: 18 },
  { day: "Sun", visitors: 256, safaris: 20 },
];

export const dailySafariStats = [
  { hour: "6AM", sightings: 12, vehicles: 4 },
  { hour: "7AM", sightings: 18, vehicles: 6 },
  { hour: "8AM", sightings: 15, vehicles: 5 },
  { hour: "9AM", sightings: 8, vehicles: 3 },
  { hour: "10AM", sightings: 4, vehicles: 2 },
  { hour: "3PM", sightings: 10, vehicles: 4 },
  { hour: "4PM", sightings: 14, vehicles: 5 },
  { hour: "5PM", sightings: 20, vehicles: 6 },
  { hour: "6PM", sightings: 16, vehicles: 4 },
];

export const animalMovementTrends = [
  { month: "Jan", tigers: 24, leopards: 18, deer: 156, bears: 12 },
  { month: "Feb", tigers: 28, leopards: 22, deer: 142, bears: 15 },
  { month: "Mar", tigers: 32, leopards: 19, deer: 168, bears: 18 },
  { month: "Apr", tigers: 26, leopards: 24, deer: 134, bears: 22 },
  { month: "May", tigers: 30, leopards: 16, deer: 120, bears: 20 },
  { month: "Jun", tigers: 22, leopards: 14, deer: 98, bears: 16 },
];

export const seasonalPatterns = [
  { season: "Winter", activity: 78, sightings: 890 },
  { season: "Spring", activity: 92, sightings: 1240 },
  { season: "Summer", activity: 65, sightings: 720 },
  { season: "Monsoon", activity: 45, sightings: 380 },
];

export const seatLayout = [
  [
    { id: "1A", available: true },
    { id: "1B", available: false },
    { id: "1C", available: true },
  ],
  [
    { id: "2A", available: true },
    { id: "2B", available: true },
    { id: "2C", available: false },
  ],
  [
    { id: "3A", available: false },
    { id: "3B", available: true },
    { id: "3C", available: true },
  ],
  [
    { id: "4A", available: true },
    { id: "4B", available: false },
    { id: "4C", available: true },
  ],
];
