'use client';

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { dashboardStats, missions } from "@/lib/data";
import { BarChart, Clock, Sigma, CheckCircle, AlertTriangle, XCircle, FileText } from 'lucide-react';

export default function AnalyticsReportPage() {
    const kpis = [
        { title: "Total Surveys Completed", value: missions.filter(m => m.status === 'Completed').length, icon: Sigma, color: "text-primary" },
        { title: "Success Rate", value: `${((missions.filter(m => m.status === 'Completed').length / missions.length) * 100).toFixed(0)}%`, icon: CheckCircle, color: "text-green-500" },
        { title: "Total Flight Time (hrs)", value: dashboardStats.totalFlightTime, icon: Clock, color: "text-orange-500" },
        { title: "Aborted Missions", value: missions.filter(m => m.status === 'Aborted').length, icon: AlertTriangle, color: "text-destructive" },
    ]

    const statusVariant = {
        "Completed": "default",
        "In-progress": "secondary",
        "Aborted": "destructive",
        "Planned": "outline",
    } as const;

    const statusIcons = {
        "Completed": <CheckCircle className="size-4 text-green-500" />,
        "In-progress": <Clock className="size-4 text-yellow-500" />,
        "Aborted": <XCircle className="size-4 text-red-500" />,
        "Planned": <FileText className="size-4 text-gray-500" />,
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
                <BarChart className="size-8 text-primary" />
                <h1 className="font-headline text-3xl font-bold tracking-tight">Survey Reporting & Analytics</h1>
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Missions Map</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="aspect-video w-full overflow-hidden rounded-lg border">
                            <Image src="https://placehold.co/1200x600.png" width={1200} height={600} alt="Map view of all missions" data-ai-hint="missions map satellite" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Individual Flight Statistics</CardTitle>
                    </CardHeader>
                    <CardContent className="max-h-[380px] overflow-y-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Mission</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Duration (min)</TableHead>
                                    <TableHead>Drone ID</TableHead>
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
                                            <Badge variant={statusVariant[mission.status]} className="w-[110px] justify-center gap-2">
                                                {statusIcons[mission.status]}
                                                {mission.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right font-mono">{mission.duration}</TableCell>
                                        <TableCell className="font-mono">{mission.droneId}</TableCell>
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
