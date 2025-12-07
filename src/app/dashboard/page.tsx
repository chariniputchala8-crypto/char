
'use client';
import {
  Activity,
  Briefcase,
  CalendarCheck,
  FileText,
  MessageCircle,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CollegeAssistantChat } from "@/components/chat/college-assistant-chat";
import { useUser } from "@/firebase";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function DashboardPage() {
  const { user, loading } = useUser();
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

  const displayName = user?.displayName || user?.email?.split('@')[0] || "Student";
  const welcomeMessage = `Welcome Back, ${displayName.charAt(0).toUpperCase() + displayName.slice(1)}!`;

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-headline">{loading ? 'Loading...' : welcomeMessage}</h1>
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
                    <CardTitle>College Assistant</CardTitle>
                    <CardDescription>
                    Have questions? Ask our AI assistant anything about the college.
                    </CardDescription>
                </div>
                <MessageCircle className="h-6 w-6 ml-auto text-primary" />
            </CardHeader>
            <CardContent>
                <CollegeAssistantChat />
            </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Logged in as: <Badge variant="outline">{user?.email}</Badge></CardDescription>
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
