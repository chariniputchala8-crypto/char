
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function AdminStudentsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Students</CardTitle>
        <CardDescription>View and manage student information.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg">
        <Users className="h-16 w-16 text-muted-foreground" />
        <p className="mt-4 text-lg font-semibold">Student Management Coming Soon</p>
        <p className="mt-2 text-sm text-muted-foreground">
          This section will allow you to search, view, and edit student profiles.
        </p>
      </CardContent>
    </Card>
  );
}
