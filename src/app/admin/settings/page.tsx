
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function AdminSettingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>System Settings</CardTitle>
        <CardDescription>Configure application-wide settings.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg">
        <Settings className="h-16 w-16 text-muted-foreground" />
        <p className="mt-4 text-lg font-semibold">Settings Panel Coming Soon</p>
        <p className="mt-2 text-sm text-muted-foreground">
          This section will provide options to configure the CollegeCentral platform.
        </p>
      </CardContent>
    </Card>
  );
}
