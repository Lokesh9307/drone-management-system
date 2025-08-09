export type Drone = {
  id: string;
  model: string;
  status: 'Available' | 'In-mission' | 'Maintenance';
  battery: number;
  location: string;
  flightTime: number;
};

export type Mission = {
  id: string;
  name: string;
  date: string;
  status: 'Completed' | 'In-progress' | 'Aborted' | 'Planned';
  duration: number;
  distance: number;
  coverage: number;
  droneId: string;
  coords?: [number, number];
};

export const dashboardStats = {
  totalSurveys: 128,
  activeMissions: 4,
  totalDrones: 12,
  totalFlightTime: 752,
};

export const surveysByMonth = [
  { month: 'Jan', surveys: 8 },
  { month: 'Feb', surveys: 12 },
  { month: 'Mar', surveys: 20 },
  { month: 'Apr', surveys: 15 },
  { month: 'May', surveys: 25 },
  { month: 'Jun', surveys: 32 },
  { month: 'Jul', surveys: 18 },
];

export const drones: Drone[] = [
  { id: 'DD-001', model: 'AeroScout Pro', status: 'In-mission', battery: 68, location: 'Site A, USA', flightTime: 12.5 },
  { id: 'DD-002', model: 'AeroScout Pro', status: 'Available', battery: 100, location: 'HQ, Germany', flightTime: 0 },
  { id: 'DD-003', model: 'SkyRanger X', status: 'In-mission', battery: 45, location: 'Site B, Brazil', flightTime: 21.2 },
  { id: 'DD-004', model: 'GeoMapper II', status: 'Available', battery: 95, location: 'Site A, USA', flightTime: 5.1 },
  { id: 'DD-005', model: 'AeroScout Pro', status: 'In-mission', battery: 82, location: 'Site C, Australia', flightTime: 8.9 },
  { id: 'DD-006', model: 'SkyRanger X', status: 'Maintenance', battery: 0, location: 'HQ, Germany', flightTime: 150.7 },
  { id: 'DD-007', model: 'GeoMapper II', status: 'Available', battery: 100, location: 'Site B, Brazil', flightTime: 0.5 },
  { id: 'DD-008', model: 'AeroScout Pro', status: 'Available', battery: 100, location: 'HQ, Germany', flightTime: 0 },
  { id: 'DD-009', model: 'SkyRanger X', status: 'In-mission', battery: 71, location: 'Site D, Japan', flightTime: 15.3 },
];

export const missions: Mission[] = [
  { id: 'M-0512', name: 'Site A - Perimeter Scan', date: '2024-07-22', status: 'In-progress', duration: 45, distance: 12, coverage: 85, droneId: 'DD-001', coords: [34.0522, -118.2437] },
  { id: 'M-0511', name: 'Site B - Crosshatch Survey', date: '2024-07-21', status: 'Completed', duration: 120, distance: 35, coverage: 98, droneId: 'DD-003', coords: [-23.5505, -46.6333] },
  { id: 'M-0510', name: 'Site C - Infrastructure Inspection', date: '2024-07-21', status: 'Completed', duration: 85, distance: 22, coverage: 95, droneId: 'DD-005', coords: [-33.8688, 151.2093] },
  { id: 'M-0509', name: 'HQ - Test Flight', date: '2024-07-20', status: 'Aborted', duration: 15, distance: 3, coverage: 20, droneId: 'DD-002', coords: [52.5200, 13.4050] },
  { id: 'M-0508', name: 'Site A - Topographical Mapping', date: '2024-07-19', status: 'Completed', duration: 150, distance: 42, coverage: 100, droneId: 'DD-004', coords: [34.0522, -118.2437] },
  { id: 'M-0507', name: 'Site D - Coastal Erosion Survey', date: '2024-07-22', status: 'In-progress', duration: 60, distance: 18, coverage: 70, droneId: 'DD-009', coords: [35.6895, 139.6917] },
  { id: 'M-0506', name: 'Site B - Pre-construction Survey', date: '2024-07-18', status: 'Completed', duration: 95, distance: 28, coverage: 99, droneId: 'DD-007', coords: [-23.5505, -46.6333] },
];
