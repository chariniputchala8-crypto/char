
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, QrCode, TrendingDown, TrendingUp } from "lucide-react";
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
  const [targetPercentage, setTargetPercentage] = useState(75);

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
  
  const classesToReachTarget = useMemo(() => {
    if (targetPercentage > 100) return Infinity;
    if (targetPercentage <= overallPercentage) return 0;

    const targetDecimal = targetPercentage / 100;
    
    // If target is 100%, we must attend all future classes, which is impossible if we have already missed one.
    if (targetDecimal === 1 && overall.totalAttended < overall.totalClasses) {
        return Infinity;
    }
    
    // Formula: needed = (target * total - attended) / (1 - target)
    // We need to find 'x' (classes to attend) such that (attended + x) / (total + x) >= target
    // attended + x >= target * total + target * x
    // x - target * x >= target * total - attended
    // x * (1 - target) >= target * total - attended
    // x >= (target * total - attended) / (1 - target)
    const requiredClasses = (targetDecimal * overall.totalClasses - overall.totalAttended) / (1 - targetDecimal);
    
    if (requiredClasses < 0) return 0;

    return Math.ceil(requiredClasses);
  }, [targetPercentage, overall.totalAttended, overall.totalClasses, overallPercentage]);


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
            <CardTitle>Attendance Calculators</CardTitle>
            <CardDescription>Project future attendance and plan how to meet your goals.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-md mb-2">"What-If" Absence Calculator</h3>
              <div className="space-y-2">
                <Label htmlFor="missed-classes">If I miss</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="missed-classes"
                    type="number"
                    value={missedClasses}
                    onChange={(e) => setMissedClasses(parseInt(e.target.value) || 0)}
                    min="0"
                    className="w-20 text-center"
                  />
                  <Label htmlFor="missed-classes">more class(es), my attendance will be</Label>
                   <div className="flex items-center justify-center gap-1 font-bold text-lg p-2 bg-muted rounded-md ml-auto">
                    <span>{projectedPercentage}%</span>
                    {projectedPercentage < overallPercentage ? (
                        <TrendingDown className="h-5 w-5 text-destructive" />
                    ) : projectedPercentage > overallPercentage ? (
                        <TrendingUp className="h-5 w-5 text-green-600" />
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
            
            <Separator />

            <div>
              <h3 className="font-semibold text-md mb-2">Target Percentage Calculator</h3>
              <div className="space-y-2">
                 <Label htmlFor="target-percentage">To reach</Label>
                <div className="flex items-center gap-2">
                    <Input
                        id="target-percentage"
                        type="number"
                        value={targetPercentage}
                        onChange={(e) => setTargetPercentage(parseInt(e.target.value) || 0)}
                        min="0"
                        max="100"
                        className="w-20 text-center"
                    />
                    <Label htmlFor="target-percentage">% attendance, I need to attend</Label>
                </div>
                 <div className="p-4 bg-muted rounded-lg text-center mt-2">
                    {classesToReachTarget === 0 ? (
                         <p className="text-sm">You have already met this target!</p>
                    ) : isFinite(classesToReachTarget) ? (
                        <p className="text-sm">
                            You need to attend the next <span className="font-bold text-primary">{classesToReachTarget}</span> class(es) consecutively.
                        </p>
                    ) : (
                        <p className="text-sm text-destructive">This target is not mathematically reachable from your current standing.</p>
                    )}
                </div>
              </div>
            </div>

          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground">Note: These calculators are estimates and assume all future classes are part of the total count.</p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
