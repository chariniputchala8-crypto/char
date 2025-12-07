
'use client';

import {
  Activity,
  ArrowUpRight,
  Briefcase,
  CalendarCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { useEffect, useState } from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Skeleton } from "@/components/ui/skeleton";

const chartConfig = {
  total: {
    label: "Students",
    color: "hsl(var(--primary))",
  },
};

type ChartData = { month: string; total: number };

const recentPlacements = [
    { name: "Olivia Martin", role: "Software Engineer @ Innovate Inc.", branch: "CSE", avatarId: "olivia-martin" },
    { name: "Jackson Lee", role: "Data Analyst @ DataDriven Co.", branch: "ECE", avatarId: "jackson-lee" },
    { name: "Isabella Nguyen", role: "AI/ML Intern @ QuantumLeap", branch: "IT", avatarId: "isabella-nguyen" },
    { name: "William Kim", role: "Frontend Developer @ NextGen", branch: "CSE", avatarId: "william-kim" }
]

export default function AdminDashboardPage() {
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [loadingChart, setLoadingChart] = useState(true);

  useEffect(() => {
    // Generate data on the client to avoid hydration mismatch
    setChartData([
      { month: "January", total: Math.floor(Math.random() * 100) + 50 },
      { month: "February", total: Math.floor(Math.random() * 100) + 50 },
      { month: "March", total: Math.floor(Math.random() * 100) + 50 },
      { month: "April", total: Math.floor(Math.random() * 100) + 50 },
      { month: "May", total: Math.floor(Math.random() * 100) + 50 },
      { month: "June", total: Math.floor(Math.random() * 100) + 50 },
    ]);
    setLoadingChart(false);
  }, []);
  
  const getAvatar = (id: string) => PlaceHolderImages.find(p => p.id === id);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,254</div>
            <p className="text-xs text-muted-foreground">+5.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Placements This Year</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+235</div>
            <p className="text-xs text-muted-foreground">+12.1% from last year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Attendance</CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">+1.9% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Faculty</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78</div>
            <p className="text-xs text-muted-foreground">+2 since last semester</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>New Student Enrollment</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
          </CardHeader>
          <CardContent>
            {loadingChart ? (
              <Skeleton className="h-[350px] w-full" />
            ) : (
             <ChartContainer config={chartConfig}>
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="total" fill="var(--color-total)" radius={4} />
              </BarChart>
            </ChartContainer>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Recent Placements</CardTitle>
              <CardDescription>
                Recently placed students.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/admin/placements">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="grid gap-8">
            {recentPlacements.map(p => {
                 const avatar = getAvatar(p.avatarId);
                 return (
                    <div key={p.name} className="flex items-center gap-4">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                        <AvatarImage src={avatar?.imageUrl} alt={p.name} data-ai-hint={avatar?.imageHint} />
                        <AvatarFallback>{p.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                        <p className="text-sm font-medium leading-none">{p.name}</p>
                        <p className="text-sm text-muted-foreground">
                           {p.role}
                        </p>
                        </div>
                        <div className="ml-auto font-medium">{p.branch}</div>
                    </div>
                );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
