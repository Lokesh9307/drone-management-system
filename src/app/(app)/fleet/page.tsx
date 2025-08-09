
'use client';

import { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import type { Drone } from '@/lib/data';
import { drones as initialDrones, missions } from '@/lib/data';
import { Pause, Play, StopCircle, BatteryFull, BatteryMedium, BatteryLow, MapPin, Plane } from 'lucide-react';
import React from 'react';

// Dynamically import the map component to ensure it's client-side only
const FleetMap = dynamic(() => import('@/components/fleet/map'), { 
    ssr: false,
    loading: () => <div className="aspect-video w-full bg-muted animate-pulse" />
});

// Define a type for our simulated drone that includes position
export type SimulatedDrone = Drone & {
  position: [number, number];
  missionPath: [number, number][];
};

const missionPathData: { [key: string]: [number, number][] } = {
    'M-0512': [[34.0522, -118.2437], [34.0530, -118.2445], [34.0540, -118.2450], [34.0550, -118.2440], [34.0545, -118.2430]],
    'M-0511': [[-23.5505, -46.6333], [-23.5515, -46.6340], [-23.5525, -46.6335], [-23.5515, -46.6325]],
    'M-0509': [[52.5200, 13.4050], [52.5210, 13.4055], [52.5220, 13.4060], [52.5215, 13.4070]],
    'M-0507': [[35.6895, 139.6917], [35.6905, 139.6925], [35.6915, 139.6915], [35.6900, 139.6905]],
};

const getStatusColor = (status: Drone['status']) => {
    switch (status) {
      case 'In-mission': return 'bg-accent/20 border-accent text-accent-foreground';
      case 'Available': return 'bg-green-500/20 border-green-500 text-green-700 dark:text-green-400';
      case 'Maintenance': return 'bg-yellow-500/20 border-yellow-500 text-yellow-700 dark:text-yellow-400';
      default: return 'bg-muted';
    }
  };
  
const getBatteryIcon = (level: number) => {
    if (level > 70) return <BatteryFull className="text-green-500" />;
    if (level > 30) return <BatteryMedium className="text-yellow-500" />;
    return <BatteryLow className="text-red-500" />;
}

const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

const MemoizedFleetMap = React.memo(FleetMap);

function MissionStatusUpdater({ children }: { children: (drones: SimulatedDrone[], missionProgress: number, timeRemaining: number, eta: string) => React.ReactNode }) {
    const [drones, setDrones] = useState<SimulatedDrone[]>(() =>
        initialDrones.map(drone => {
            const mission = missions.find(m => m.droneId === drone.id && m.status === 'In-progress');
            const missionPath = mission ? missionPathData[mission.id] || [] : [];
            return {
                ...drone,
                position: missionPath.length > 0 ? missionPath[0] : [34.0522, -118.2437], // Default to LA
                missionPath
            };
        })
    );

    const [missionProgress, setMissionProgress] = useState(72);
    const [timeRemaining, setTimeRemaining] = useState(18 * 60); // in seconds
    const [eta, setEta] = useState('');

    useEffect(() => {
        const interval = setInterval(() => {
            let anyInMission = false;
            setDrones(prevDrones =>
                prevDrones.map(drone => {
                    if (drone.status === 'In-mission' && drone.missionPath.length > 0) {
                        anyInMission = true;
                        const batteryDrain = Math.random() * 0.1;
                        const newBattery = Math.max(0, drone.battery - batteryDrain);

                        const currentIndex = drone.missionPath.findIndex(p => p[0] === drone.position[0] && p[1] === drone.position[1]);
                        const nextIndex = (currentIndex + 1) % drone.missionPath.length;
                        const newPosition = drone.missionPath[nextIndex];

                        return { ...drone, battery: newBattery, position: newPosition };
                    }
                    return drone;
                })
            );

            if (anyInMission) {
                setMissionProgress(p => (p < 100 ? p + 0.05 : 100));
                setTimeRemaining(t => {
                    const newTime = t > 0 ? t - 1 : 0;
                    return newTime;
                });
            }

        }, 2000);
        return () => clearInterval(interval);
    }, []);
    
    useEffect(() => {
        if (timeRemaining > 0) {
            const etaDate = new Date(Date.now() + timeRemaining * 1000);
            setEta(etaDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        }
    }, [timeRemaining]);


    return <>{children(drones, missionProgress, timeRemaining, eta)}</>;
}

export default function FleetPage() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
                <Plane className="size-8 text-primary" />
                <h1 className="font-headline text-3xl font-bold tracking-tight">Fleet Management</h1>
            </div>
            <MissionStatusUpdater>
                {(drones, missionProgress, timeRemaining, eta) => {
                    const activeDrones = drones.filter(d => d.status === 'In-mission');
                    return (
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                            <div className="lg:col-span-2">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Real-Time Mission Monitoring</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="aspect-video w-full overflow-hidden rounded-lg border">
                                            <MemoizedFleetMap drones={activeDrones} />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <Card>
                                                <CardHeader className="pb-2">
                                                    <CardTitle className="text-sm font-medium">Mission Progress</CardTitle>
                                                </CardHeader>
                                                <CardContent>
                                                    <div className="text-2xl font-bold">{missionProgress.toFixed(1)}%</div>
                                                    <Progress value={missionProgress} className="mt-2 h-2" />
                                                </CardContent>
                                            </Card>
                                            <Card>
                                                <CardHeader className="pb-2">
                                                    <CardTitle className="text-sm font-medium">Est. Time Remaining</CardTitle>
                                                </CardHeader>
                                                <CardContent>
                                                    <div className="text-2xl font-bold font-mono">{formatTime(timeRemaining)}</div>
                                                    <p className="text-xs text-muted-foreground">ETA: {eta || '...'}</p>
                                                </CardContent>
                                            </Card>
                                            <Card>
                                                <CardHeader className="pb-2">
                                                    <CardTitle className="text-sm font-medium">Mission Controls</CardTitle>
                                                </CardHeader>
                                                <CardContent className="flex items-center gap-2">
                                                    <Button variant="outline" size="icon"><Pause className="size-4" /></Button>
                                                    <Button variant="outline" size="icon"><Play className="size-4" /></Button>
                                                    <Button variant="destructive" size="icon"><StopCircle className="size-4" /></Button>
                                                </CardContent>
                                            </Card>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                            <div className="lg:col-span-1">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Drone Inventory</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4 max-h-[70vh] overflow-y-auto">
                                        {drones.map(drone => (
                                            <Card key={drone.id} className="p-4 flex flex-col gap-3">
                                                <div className="flex items-center justify-between">
                                                    <p className="font-semibold font-headline">{drone.id}</p>
                                                    <Badge variant="outline" className={getStatusColor(drone.status)}>{drone.status}</Badge>
                                                </div>
                                                <p className="text-sm text-muted-foreground">{drone.model}</p>
                                                <div className="flex items-center justify-between text-sm">
                                                    <div className="flex items-center gap-2">
                                                        {getBatteryIcon(drone.battery)}
                                                        <span>{drone.battery.toFixed(0)}%</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-muted-foreground">
                                                        <MapPin className="size-4" />
                                                        <span>{drone.location}</span>
                                                    </div>
                                                </div>
                                                <Progress value={drone.battery} className="h-2" />
                                            </Card>
                                        ))}
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    );
                }}
            </MissionStatusUpdater>
        </div>
    );
}
