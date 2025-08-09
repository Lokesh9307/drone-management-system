
'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import "leaflet-defaulticon-compatibility";

type AnalyticsMapProps = {
    locations: {
        position: [number, number];
        name: string;
    }[];
}

const AnalyticsMap = ({ locations }: AnalyticsMapProps) => {
    // Default center to the first location or a default coordinate
    const mapCenter = locations.length > 0 ? locations[0].position : [51.505, -0.09] as [number, number];

    return (
        <MapContainer center={mapCenter} zoom={4} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {locations.map((location, idx) => (
                <Marker key={idx} position={location.position}>
                    <Popup>
                        {location.name}
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
};

export default AnalyticsMap;
