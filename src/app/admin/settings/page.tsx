
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>System Settings</CardTitle>
          <CardDescription>Configure application-wide settings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="appName">Application Name</Label>
            <Input id="appName" defaultValue="CollegeCentral" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="adminEmail">Administrator Email</Label>
            <Input id="adminEmail" type="email" defaultValue="admin@collegecentral.edu" />
          </div>
        </CardContent>
      </Card>
      <Separator />
      <Card>
        <CardHeader>
          <CardTitle>Theme</CardTitle>
          <CardDescription>Customize the look and feel of the application.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Dark Mode</p>
                <p className="text-sm text-muted-foreground">Feature coming soon</p>
            </div>
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Primary Color</p>
                <p className="text-sm text-muted-foreground">Feature coming soon</p>
            </div>
        </CardContent>
      </Card>
       <div className="flex justify-end">
            <Button>Save Settings</Button>
        </div>
    </div>
  );
}
