
'use client';

import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { missions, dashboardStats } from "@/lib/data";
import { Activity, Sigma, Plane, Clock, BarChart } from "lucide-react";

// Dynamically import the map component to ensure it's only client-side
const AnalyticsMap = dynamic(() => import('@/components/analytics/map'), { 
  ssr: false,
  loading: () => <div className="h-[400px] w-full rounded-lg bg-muted animate-pulse" />,
});

export default function AnalyticsReportPage() {
  const kpis = [
    { title: "Total Surveys", value: dashboardStats.totalSurveys, icon: Sigma, color: "text-primary" },
    { title: "Active Missions", value: dashboardStats.activeMissions, icon: Activity, color: "text-accent" },
    { title: "Total Drones", value: dashboardStats.totalDrones, icon: Plane, color: "text-green-500" },
    { title: "Total Flight Time (hrs)", value: dashboardStats.totalFlightTime, icon: Clock, color: "text-orange-500" },
  ];

  const statusVariant = {
    "Completed": "default",
    "In-progress": "secondary",
    "Aborted": "destructive",
    "Planned": "outline",
  } as const;

  const missionLocations = missions
    .filter(mission => mission.coords)
    .map(mission => ({
        position: mission.coords as [number, number],
        name: mission.name
    }));


  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
          <BarChart className="size-8 text-primary" />
          <h1 className="font-headline text-3xl font-bold tracking-tight">Analytics &amp; Report</h1>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <kpi.icon className={`h-4 w-4 text-muted-foreground ${kpi.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Mission Locations</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[400px] w-full rounded-lg overflow-hidden border">
                    <AnalyticsMap locations={missionLocations} />
                </div>
            </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Mission Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mission</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Drone</TableHead>
                  <TableHead className="text-right">Coverage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {missions.map((mission) => (
                  <TableRow key={mission.id}>
                    <TableCell>
                      <div className="font-medium">{mission.id}</div>
                      <div className="text-xs text-muted-foreground">{mission.name}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[mission.status]} className="w-[100px] justify-center">
                        {mission.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{mission.droneId}</TableCell>
                    <TableCell className="text-right">{mission.coverage}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
