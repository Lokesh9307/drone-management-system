
'use client';

import { Map, Marker, Overlay, ZoomControl } from 'pigeon-maps';
import { useMemo } from 'react';
import type { SimulatedDrone } from '@/app/(app)/fleet/page';
import { Plane } from 'lucide-react';

type FleetMapProps = {
    drones: SimulatedDrone[];
}

const FleetMap = ({ drones }: FleetMapProps) => {

    const mapCenter = useMemo(() => {
        if (drones.length > 0) {
            const avgLat = drones.reduce((sum, d) => sum + d.position[0], 0) / drones.length;
            const avgLng = drones.reduce((sum, d) => sum + d.position[1], 0) / drones.length;
            return [avgLat, avgLng] as [number, number];
        }
        return [34.0522, -118.2437] as [number, number]; // Default to LA
    }, [drones]);

    return (
        <Map center={mapCenter} zoom={6}>
            <ZoomControl />
            {drones.map(drone => (
                <Marker 
                    key={drone.id} 
                    anchor={drone.position}
                    color="hsl(var(--primary))"
                >
                </Marker>
            ))}
             {drones.map(drone => (
                <Overlay key={drone.id} anchor={drone.position} offset={[-8, 20]}>
                    <div className="bg-card text-card-foreground rounded-full px-2 py-1 text-xs shadow-lg flex items-center gap-1 border">
                       <Plane className="size-3 text-primary" /> 
                       <span className="font-bold">{drone.id}</span> 
                       <span className="text-muted-foreground">{drone.battery.toFixed(0)}%</span>
                    </div>
                </Overlay>
             ))}
        </Map>
    );
};

export default FleetMap;
