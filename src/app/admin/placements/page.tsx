
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export default function AdminPlacementsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Placements</CardTitle>
        <CardDescription>Oversee and manage placement opportunities.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg">
        <Briefcase className="h-16 w-16 text-muted-foreground" />
        <p className="mt-4 text-lg font-semibold">Placement Management Coming Soon</p>
        <p className="mt-2 text-sm text-muted-foreground">
          This section will allow you to add, edit, and track company placements.
        </p>
      </CardContent>
    </Card>
  );
}
