
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { QrCode, TrendingDown, TrendingUp } from "lucide-react";
import { useState, useMemo } from "react";

const courseAttendance = [
  { course: "Data Structures", attended: 28, total: 30 },
  { course: "Algorithms", attended: 25, total: 32 },
  { course: "Database Systems", attended: 30, total: 30 },
  { course: "Operating Systems", attended: 22, total: 28 },
  { course: "Networks", attended: 27, total: 31 },
];

export default function AttendancePage() {
  const [missedClasses, setMissedClasses] = useState(0);

  const overall = useMemo(() => {
    const totalAttended = courseAttendance.reduce((sum, item) => sum + item.attended, 0);
    const totalClasses = courseAttendance.reduce((sum, item) => sum + item.total, 0);
    return { totalAttended, totalClasses };
  }, []);

  const overallPercentage = Math.round((overall.totalAttended / overall.totalClasses) * 100);

  const projectedPercentage = useMemo(() => {
    if (missedClasses < 0) return overallPercentage;
    const futureTotalClasses = overall.totalClasses + Number(missedClasses);
    if (futureTotalClasses === 0) return 0;
    return Math.round((overall.totalAttended / futureTotalClasses) * 100);
  }, [missedClasses, overall.totalAttended, overall.totalClasses, overallPercentage]);

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Overall Attendance</CardTitle>
          <CardDescription>Your attendance summary across all courses.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <div className="text-5xl font-bold text-primary">{overallPercentage}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              You've attended {overall.totalAttended} out of {overall.totalClasses} classes.
            </p>
          </div>
          <div className="w-full flex-1">
            <Progress value={overallPercentage} className="h-4" />
          </div>
          <Button size="lg" className="bg-accent hover:bg-accent/80 text-accent-foreground">
            <QrCode className="mr-2 h-5 w-5" />
            Scan QR for Today's Class
          </Button>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Attendance by Course</CardTitle>
            <CardDescription>Detailed breakdown of your attendance for each course.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead className="text-right">Percentage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courseAttendance.map((item) => {
                  const percentage = Math.round((item.attended / item.total) * 100);
                  return (
                    <TableRow key={item.course}>
                      <TableCell className="font-medium">{item.course}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                           <span className={percentage >= 75 ? "text-green-600" : "text-red-600"}>
                            {percentage}%
                          </span>
                          <Progress value={percentage} className="w-24 h-2" />
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>"What-If" Attendance Calculator</CardTitle>
            <CardDescription>Estimate how future absences might affect your overall attendance.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="missed-classes">Number of classes you might miss</Label>
              <Input
                id="missed-classes"
                type="number"
                value={missedClasses}
                onChange={(e) => setMissedClasses(parseInt(e.target.value) || 0)}
                min="0"
                className="mt-1"
              />
            </div>
            <div className="p-4 bg-muted rounded-lg text-center">
              <p className="text-sm text-muted-foreground">Projected Overall Attendance</p>
              <div className="flex items-center justify-center gap-2 mt-1">
                <span className="text-4xl font-bold">{projectedPercentage}%</span>
                {projectedPercentage < overallPercentage ? (
                    <TrendingDown className="h-6 w-6 text-destructive" />
                ) : projectedPercentage > overallPercentage ? (
                    <TrendingUp className="h-6 w-6 text-green-600" />
                ) : null}
              </div>
               <p className="text-xs text-muted-foreground mt-2">
                This is an estimate based on your current record and {missedClasses} potential absence(s).
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground">Note: This calculator assumes future classes are added to the total. It does not account for making up classes.</p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
