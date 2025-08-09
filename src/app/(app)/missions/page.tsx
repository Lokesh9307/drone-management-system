import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { missions } from "@/lib/data";
import { PlusCircle } from "lucide-react";

export default function MissionsPage() {
  const statusVariant = {
    "Completed": "default",
    "In-progress": "secondary",
    "Aborted": "destructive",
    "Planned": "outline",
  } as const;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">Missions</h1>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Mission History</CardTitle>
          <Button asChild>
            <Link href="/optimize">
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Mission
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mission ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Duration (min)</TableHead>
                <TableHead className="text-right">Distance (km)</TableHead>
                <TableHead className="text-right">Coverage (%)</TableHead>
                <TableHead>Drone</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {missions.map((mission) => (
                <TableRow key={mission.id}>
                  <TableCell className="font-medium">{mission.id}</TableCell>
                  <TableCell>{mission.name}</TableCell>
                  <TableCell>{mission.date}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[mission.status]} className="w-[100px] justify-center">
                      {mission.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{mission.duration}</TableCell>
                  <TableCell className="text-right">{mission.distance}</TableCell>
                  <TableCell className="text-right">{mission.coverage}</TableCell>
                  <TableCell>{mission.droneId}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
