
'use client';

import { Map, Marker, Overlay } from 'pigeon-maps';
import { useState } from 'react';

type AnalyticsMapProps = {
    locations: {
        position: [number, number];
        name: string;
    }[];
}

const AnalyticsMap = ({ locations }: AnalyticsMapProps) => {
    const [tooltip, setTooltip] = useState<{ name: string; position: [number, number] } | null>(null);

    // Default center to the first location or a default coordinate
    const mapCenter = locations.length > 0 ? locations[0].position : [51.505, -0.09] as [number, number];

    return (
        <Map defaultCenter={mapCenter} defaultZoom={4}>
            {locations.map((location, idx) => (
                <Marker 
                    key={idx} 
                    anchor={location.position} 
                    color="hsl(var(--primary))"
                    onMouseOver={() => setTooltip({ name: location.name, position: location.position })}
                    onMouseOut={() => setTooltip(null)}
                />
            ))}

            {tooltip && (
                 <Overlay anchor={tooltip.position} offset={[0, -20]}>
                    <div className="bg-popover text-popover-foreground rounded-md px-2 py-1 text-sm shadow-md">
                        {tooltip.name}
                    </div>
                </Overlay>
            )}
        </Map>
    );
};

export default AnalyticsMap;
