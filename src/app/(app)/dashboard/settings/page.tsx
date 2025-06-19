"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Bell, Shield, Palette, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/user-context";
import { toast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { user, logout } = useAuth();

  const handleSaveChanges = () => {
    // Placeholder for saving settings
    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated.",
    });
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Bell /> Notifications</CardTitle>
          <CardDescription>Manage how you receive notifications from Crowd.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="email-notifications" className="flex flex-col space-y-1">
              <span>Email Notifications</span>
              <span className="font-normal leading-snug text-muted-foreground">
                Receive updates about new matches, messages, and platform news.
              </span>
            </Label>
            <Switch id="email-notifications" defaultChecked />
          </div>
          <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="push-notifications" className="flex flex-col space-y-1">
              <span>Push Notifications</span>
              <span className="font-normal leading-snug text-muted-foreground">
                Get real-time alerts on your device (if app supported).
              </span>
            </Label>
            <Switch id="push-notifications" />
          </div>
           <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="weekly-summary" className="flex flex-col space-y-1">
              <span>Weekly Summary Email</span>
              <span className="font-normal leading-snug text-muted-foreground">
                A digest of your activity and potential opportunities.
              </span>
            </Label>
            <Switch id="weekly-summary" defaultChecked />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Shield /> Account & Security</CardTitle>
          <CardDescription>Manage your account details and security settings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" defaultValue={user?.email} disabled className="mt-1"/>
            <p className="text-xs text-muted-foreground mt-1">Your email address cannot be changed here.</p>
          </div>
          <div>
            <Button variant="outline">Change Password</Button>
          </div>
          <div>
            <Button variant="destructive" onClick={logout} className="bg-destructive hover:bg-destructive/90">
              <LogOut className="mr-2 h-4 w-4" /> Log Out
            </Button>
             <p className="text-xs text-muted-foreground mt-1">You will be logged out of your current session.</p>
          </div>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Palette /> Appearance</CardTitle>
          <CardDescription>Customize the look and feel of the platform.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
           <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="dark-mode" className="flex flex-col space-y-1">
              <span>Dark Mode</span>
              <span className="font-normal leading-snug text-muted-foreground">
                Toggle between light and dark themes.
              </span>
            </Label>
            {/* This is a visual toggle, actual theme switching needs implementation using next-themes or similar */}
            <Switch id="dark-mode" onClick={() => {
                document.documentElement.classList.toggle('dark');
                toast({title: "Theme Changed", description: `Switched to ${document.documentElement.classList.contains('dark') ? 'Dark' : 'Light'} Mode`});
            }}/>
          </div>
        </CardContent>
      </Card>

      <div className="pt-4 flex justify-end">
        <Button onClick={handleSaveChanges} className="bg-primary hover:bg-primary/90">Save All Settings</Button>
      </div>
    </div>
  );
}
