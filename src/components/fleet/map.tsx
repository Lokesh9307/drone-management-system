
'use client';

import { MapContainer, TileLayer, Marker, Polyline, Tooltip, useMap } from 'react-leaflet';
import { divIcon, type Map } from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { Plane } from 'lucide-react';
import type { Drone } from '@/lib/data';
import { useEffect, useMemo, useRef } from 'react';

type SimulatedDrone = Drone & {
  position: [number, number];
  missionPath: [number, number][];
};

interface FleetMapProps {
  drones: SimulatedDrone[];
}

const droneIcon = divIcon({
    html: renderToStaticMarkup(
        <div className="relative">
            <Plane className="size-6 text-primary -rotate-45" />
        </div>
    ),
    className: 'bg-transparent border-0',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
});


function MapUpdater({ drones, center }: { drones: SimulatedDrone[], center: [number, number] }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center, map.getZoom(), { animate: true });
    }, [center, map]);

    return (
        <>
            {drones.map(drone => (
                <Marker key={drone.id} position={drone.position} icon={droneIcon}>
                    <Tooltip permanent direction="top" offset={[0, -10]}>
                        <div className="font-bold">{drone.id}</div>
                        <div>{drone.battery.toFixed(0)}%</div>
                    </Tooltip>
                </Marker>
            ))}

            {drones.map(drone => (
                drone.missionPath.length > 0 && (
                    <Polyline key={`path-${drone.id}`} positions={drone.missionPath} color="hsl(var(--primary))" weight={3} opacity={0.7} dashArray="5, 10" />
                )
            ))}
        </>
    );
}

// Custom hook to calculate the center of the map based on active drones
function useMapCenter(drones: SimulatedDrone[]): [number, number] {
    return useMemo(() => {
        if (drones.length === 0) {
            return [34.0522, -118.2437]; // Default to LA if no drones
        }
        const avgLat = drones.reduce((sum, drone) => sum + drone.position[0], 0) / drones.length;
        const avgLng = drones.reduce((sum, drone) => sum + drone.position[1], 0) / drones.length;
        return [avgLat, avgLng];
    }, [drones]);
}

export default function FleetMap({ drones }: FleetMapProps) {
  const mapCenter = useMapCenter(drones);
  
  return (
    <MapContainer center={mapCenter} zoom={13} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapUpdater drones={drones} center={mapCenter} />
    </MapContainer>
  );
}
