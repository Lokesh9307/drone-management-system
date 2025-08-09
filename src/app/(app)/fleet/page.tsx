'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import type { Drone } from '@/lib/data';
import { drones as initialDrones } from '@/lib/data';
import { Pause, Play, StopCircle, BatteryFull, BatteryMedium, BatteryLow, MapPin } from 'lucide-react';

export default function FleetPage() {
  const [drones, setDrones] = useState<Drone[]>(initialDrones);
  const [missionProgress, setMissionProgress] = useState(72);
  const [timeRemaining, setTimeRemaining] = useState(18 * 60); // in seconds

  useEffect(() => {
    const interval = setInterval(() => {
      setDrones(prevDrones =>
        prevDrones.map(drone => {
          if (drone.status === 'In-mission') {
            const batteryDrain = Math.random() * 0.1;
            const newBattery = Math.max(0, drone.battery - batteryDrain);
            return { ...drone, battery: newBattery };
          }
          return drone;
        })
      );
      
      const inMissionDrones = drones.some(d => d.status === 'In-mission');

      if (inMissionDrones) {
          setMissionProgress(p => (p < 100 ? p + 0.05 : 100));
          setTimeRemaining(t => (t > 0 ? t - 1 : 0));
      }

    }, 1000);
    return () => clearInterval(interval);
  }, [drones]);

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

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">Fleet Management</h1>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Real-Time Mission Monitoring</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="aspect-video w-full overflow-hidden rounded-lg border">
                        <Image src="https://placehold.co/1200x600.png" width={1200} height={600} alt="Map view of mission" data-ai-hint="map satellite view" />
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
                                <p className="text-xs text-muted-foreground">ETA: {new Date(Date.now() + timeRemaining * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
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
    </div>
  );
}
