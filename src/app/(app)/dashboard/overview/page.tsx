"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/user-context";
import { Activity, DollarSign, Users, FileText, BarChart3, Lightbulb } from "lucide-react";
import Image from "next/image";

export default function OverviewPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome, {
            user?.role === 'founder'
              ? user?.companyName || user?.name || user?.email
              : user?.name || user?.email
          }!
        </h1>
        <p className="text-muted-foreground">Here's what's happening on Backr today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Pitches</CardTitle>
            <FileText className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+5 from last week</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Potential Matches</CardTitle>
            <Users className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user?.role === 'founder' ? '8 Investors' : '15 Startups'}</div>
            <p className="text-xs text-muted-foreground">Based on your profile</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profile Completion</CardTitle>
            <Activity className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">75%</div>
            <Progress value={75} className="mt-2 h-2" />
          </CardContent>
          <CardFooter className="pt-2">
             <Button variant="link" size="sm" className="p-0 h-auto text-xs">Complete Profile</Button>
          </CardFooter>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Lightbulb className="text-primary"/> AI Insights</CardTitle>
            <CardDescription>Discover opportunities with our AI-powered tools.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-md">
              <div>
                <h3 className="font-semibold">Startup Score Analysis</h3>
                <p className="text-sm text-muted-foreground">Get viability scores for startups.</p>
              </div>
              <Button variant="outline" size="sm">Explore Scores</Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-md">
              <div>
                <h3 className="font-semibold">Smart Matching</h3>
                <p className="text-sm text-muted-foreground">Find relevant connections.</p>
              </div>
              <Button variant="outline" size="sm">View Matches</Button>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BarChart3 className="text-accent"/> Market Trends</CardTitle>
            <CardDescription>Stay updated with the latest in your sector.</CardDescription>
          </CardHeader>
          <CardContent>
            <Image src="https://placehold.co/600x300.png" alt="Market Trends Chart" width={600} height={300} className="rounded-md" data-ai-hint="finance chart"/>
            <p className="text-sm text-muted-foreground mt-2">Fintech investments are up by 15% this quarter. <a href="#" className="text-primary hover:underline">Learn more</a>.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
