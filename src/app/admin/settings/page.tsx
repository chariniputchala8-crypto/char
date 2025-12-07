
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/hooks/use-theme";
import { Paintbrush } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const themes = [
    { name: 'default', color: 'hsl(231 48% 48%)' },
    { name: 'green', color: 'hsl(142 71% 45%)' },
    { name: 'orange', color: 'hsl(25 95% 53%)' },
    { name: 'rose', color: 'hsl(347 77% 52%)' },
    { name: 'violet', color: 'hsl(259 79% 65%)' },
];

export default function AdminSettingsPage() {
    const { theme, setTheme } = useTheme();

    const handleSave = () => {
        toast({
            title: "Settings Saved!",
            description: "Your changes have been successfully saved.",
        })
    }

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
            <div className="space-y-2">
                <Label>Primary Color</Label>
                <div className="flex gap-2">
                    {themes.map((t) => (
                        <Button
                            key={t.name}
                            variant="outline"
                            size="icon"
                            onClick={() => setTheme(t.name)}
                            className={cn(
                                "h-8 w-8 rounded-full",
                                theme === t.name && "border-2 border-primary"
                            )}
                        >
                            <span
                                className="h-6 w-6 rounded-full"
                                style={{ backgroundColor: t.color }}
                            />
                            <span className="sr-only">{t.name}</span>
                        </Button>
                    ))}
                </div>
            </div>
        </CardContent>
      </Card>
       <div className="flex justify-end">
            <Button onClick={handleSave}>Save Settings</Button>
        </div>
    </div>
  );
}
