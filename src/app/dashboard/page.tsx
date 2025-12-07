
import {
  Activity,
  ArrowUpRight,
  Briefcase,
  CalendarCheck,
  CreditCard,
  DollarSign,
  FileText,
  Users,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function DashboardPage() {
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-headline">Welcome Back, Alex!</h1>
        <div className="flex items-center gap-4">
          <p className="text-muted-foreground text-sm">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Attendance
            </CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">88%</div>
            <p className="text-xs text-muted-foreground">
              -2% from last month
            </p>
            <Progress value={88} className="mt-2 h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              CGPA
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.2 / 10</div>
            <p className="text-xs text-muted-foreground">
              +0.3 from last semester
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Applied Placements</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              3 new interviews scheduled
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Deadlines</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              Assignments and applications
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader className="flex flex-row items-center">
             <div className="grid gap-2">
              <CardTitle>Upcoming Placements</CardTitle>
              <CardDescription>
                New placement and internship opportunities.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1 bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/dashboard/placements">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Application Deadline
                  </TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <div className="font-medium">Innovate Inc.</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      Tech Park, Bangalore
                    </div>
                  </TableCell>
                   <TableCell>
                    <Badge variant="outline">Software Engineer Intern</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    July 30, 2024
                  </TableCell>
                  <TableCell>
                     <Button size="sm" variant="outline">Apply</Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                   <TableCell>
                    <div className="font-medium">DataDriven Co.</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      Remote
                    </div>
                  </TableCell>
                  <TableCell>
                     <Badge variant="outline">Data Analyst</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    August 5, 2024
                  </TableCell>
                  <TableCell>
                     <Button size="sm" variant="outline">Apply</Button>
                  </TableCell>
                </TableRow>
                 <TableRow>
                  <TableCell>
                    <div className="font-medium">QuantumLeap</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      Hitech City, Hyderabad
                    </div>
                  </TableCell>
                   <TableCell>
                    <Badge variant="outline">AI/ML Intern</Badge>
                  </TableCell>
                  <TableCell className="hidden md-table-cell">
                    August 10, 2024
                  </TableCell>
                  <TableCell>
                     <Button size="sm" variant="outline">Apply</Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-8">
            <div className="flex items-center gap-4">
              <Avatar className="hidden h-9 w-9 sm:flex" data-ai-hint="person face">
                <AvatarImage src={userAvatar?.imageUrl} alt="Avatar" />
                <AvatarFallback>AX</AvatarFallback>
              </Avatar>
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">
                  You applied for the Software Engineer role at Innovate Inc.
                </p>
                <p className="text-sm text-muted-foreground">
                  2 hours ago
                </p>
              </div>
            </div>
             <div className="flex items-center gap-4">
              <div className="p-2 bg-muted rounded-full">
                <FileText className="h-5 w-5 text-muted-foreground"/>
              </div>
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">
                  Your resume score increased to 85 after AI suggestions.
                </p>
                <p className="text-sm text-muted-foreground">
                  1 day ago
                </p>
              </div>
            </div>
             <div className="flex items-center gap-4">
               <div className="p-2 bg-muted rounded-full">
                <CalendarCheck className="h-5 w-5 text-muted-foreground"/>
              </div>
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">
                  Your attendance for "Data Structures" is at 95%.
                </p>
                <p className="text-sm text-muted-foreground">
                  3 days ago
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
