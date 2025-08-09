'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { dashboardStats, missions, surveysByMonth } from "@/lib/data"
import { Activity, Clock, Plane, Sigma } from 'lucide-react'

export default function DashboardPage() {
  const kpis = [
    { title: "Total Surveys", value: dashboardStats.totalSurveys, icon: Sigma, color: "text-primary" },
    { title: "Active Missions", value: dashboardStats.activeMissions, icon: Activity, color: "text-accent" },
    { title: "Total Drones", value: dashboardStats.totalDrones, icon: Plane, color: "text-green-500" },
    { title: "Total Flight Time (hrs)", value: dashboardStats.totalFlightTime, icon: Clock, color: "text-orange-500" },
  ]

  const statusVariant = {
    "Completed": "default",
    "In-progress": "secondary",
    "Aborted": "destructive",
  } as const;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">Dashboard</h1>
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
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Surveys Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={surveysByMonth}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: 'var(--radius)',
                  }}
                />
                <Bar dataKey="surveys" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Missions</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mission</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {missions.slice(0, 5).map((mission) => (
                  <TableRow key={mission.id}>
                    <TableCell>
                      <div className="font-medium">{mission.id}</div>
                      <div className="text-xs text-muted-foreground">{mission.name}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[mission.status as keyof typeof statusVariant] || 'default'}>
                        {mission.status}
                      </Badge>
                    </TableCell>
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
