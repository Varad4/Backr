"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Gauge, Users, Search, UploadCloud } from "lucide-react";
import Image from "next/image";
import { useState } from 'react';
import { startupScore as aiStartupScore } from '@/ai/flows/startup-score';
import { smartMatchInvestor } from '@/ai/flows/smart-match';
import { useAuth } from "@/contexts/user-context";
import { toast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

// Mock data for startups
const mockStartups = [
  { id: '1', name: 'Innovatech Solutions', sector: 'AI/ML', stage: 'Seed', summary: 'Revolutionizing data analytics with AI.', score: null, imageUrl: 'https://placehold.co/600x400.png?text=Innovatech', dataAiHint: 'technology office' },
  { id: '2', name: 'GreenFuture Farms', sector: 'AgriTech', stage: 'Series A', summary: 'Sustainable farming solutions for urban environments.', score: null, imageUrl: 'https://placehold.co/600x400.png?text=GreenFuture', dataAiHint: 'modern farm' },
  { id: '3', name: 'HealthSync AI', sector: 'HealthTech', stage: 'Pre-seed', summary: 'AI-powered diagnostics for rural healthcare.', score: null, imageUrl: 'https://placehold.co/600x400.png?text=HealthSync', dataAiHint: 'medical technology' },
];

interface Startup {
  id: string;
  name: string;
  sector: string;
  stage: string;
  summary: string;
  score?: number | null;
  rationale?: string;
  imageUrl: string;
  dataAiHint: string;
}

export default function StartupsPage() {
  const { user } = useAuth();
  const [startups, setStartups] = useState<Startup[]>(mockStartups);
  const [isLoadingScore, setIsLoadingScore] = useState<Record<string, boolean>>({});
  const [isLoadingMatch, setIsLoadingMatch] = useState(false);
  const [matchedStartups, setMatchedStartups] = useState<any[]>([]);
  const [startupDataForScore, setStartupDataForScore] = useState("");

  const handleGetStartupScore = async (startupId: string, startupData: string) => {
    if (!startupData.trim()) {
      toast({ title: "Error", description: "Please provide startup data to generate a score.", variant: "destructive" });
      return;
    }
    setIsLoadingScore(prev => ({ ...prev, [startupId]: true }));
    try {
      const result = await aiStartupScore({ startupData });
      setStartups(prev => prev.map(s => s.id === startupId ? { ...s, score: result.startupScore, rationale: result.rationale } : s));
      toast({ title: "Score Generated", description: `Startup score for ${startups.find(s=>s.id === startupId)?.name} is ${result.startupScore}.` });
    } catch (error) {
      console.error("Error generating startup score:", error);
      toast({ title: "Error", description: "Failed to generate startup score.", variant: "destructive" });
    } finally {
      setIsLoadingScore(prev => ({ ...prev, [startupId]: false }));
    }
  };

  const handleSmartMatch = async () => {
    if (!user || user.role !== 'investor') {
      toast({ title: "Access Denied", description: "This feature is for investors.", variant: "destructive" });
      return;
    }
    // In a real app, investorProfile would come from the user's profile
    const investorProfile = "Investor interested in early-stage (Seed, Pre-seed) HealthTech and AI/ML startups. Prefers strong technical teams and innovative products.";
    const startupProfiles = startups.map(s => `Name: ${s.name}, Sector: ${s.sector}, Stage: ${s.stage}, Summary: ${s.summary}`);
    
    setIsLoadingMatch(true);
    try {
      const results = await smartMatchInvestor({ investorProfile, startupProfiles });
      setMatchedStartups(results);
      toast({ title: "Smart Match Complete", description: `Found ${results.length} potential matches.` });
    } catch (error) {
      console.error("Error with smart match:", error);
      toast({ title: "Error", description: "Failed to perform smart match.", variant: "destructive" });
    } finally {
      setIsLoadingMatch(false);
    }
  };

  return (
    <Tabs defaultValue="browse" className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight mb-4 sm:mb-0">Startups</h1>
        <TabsList>
          <TabsTrigger value="browse">Browse All</TabsTrigger>
          <TabsTrigger value="score" disabled={user?.role !== 'investor'}>AI Startup Score</TabsTrigger>
          <TabsTrigger value="match" disabled={user?.role !== 'investor'}>Smart Match</TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="browse" className="space-y-6">
        <div className="flex items-center gap-2">
          <Input placeholder="Search startups by name, sector..." className="max-w-sm" />
          <Button variant="outline"><Search className="mr-2 h-4 w-4" /> Search</Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {startups.map((startup) => (
            <Card key={startup.id} className="flex flex-col shadow-lg">
              <CardHeader>
                <Image src={startup.imageUrl} alt={startup.name} width={600} height={300} className="rounded-t-lg aspect-[2/1] object-cover" data-ai-hint={startup.dataAiHint} />
                <CardTitle className="mt-4">{startup.name}</CardTitle>
                <CardDescription>{startup.sector} - {startup.stage}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{startup.summary}</p>
                {startup.score !== null && user?.role === 'investor' && (
                  <div className="mt-4 p-3 bg-secondary/50 rounded-md">
                    <h4 className="font-semibold flex items-center gap-1"><Gauge size={16}/> AI Score: {startup.score}/100</h4>
                    <p className="text-xs text-muted-foreground italic">{startup.rationale}</p>
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">View Details</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="score" className="space-y-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Gauge /> AI Startup Score</CardTitle>
            <CardDescription>
              {user?.role === 'investor' ? 'Analyze a startup by providing its data to get an AI-generated viability score.' : 'This feature is available for investors.'}
            </CardDescription>
          </CardHeader>
          {user?.role === 'investor' && (
            <CardContent>
              <div className="space-y-4">
                <Textarea 
                  placeholder="Paste comprehensive startup data here (business plan, financials, team info...)"
                  rows={8}
                  value={startupDataForScore}
                  onChange={(e) => setStartupDataForScore(e.target.value)}
                />
                <Button onClick={() => handleGetStartupScore('custom', startupDataForScore)} disabled={isLoadingScore['custom'] || !startupDataForScore.trim()}>
                  {isLoadingScore['custom'] ? <Skeleton className="h-5 w-5 rounded-full mr-2 animate-spin" /> : <Gauge className="mr-2 h-4 w-4" />}
                  Generate Score
                </Button>
                 {startups.find(s => s.id === 'custom' && s.score !== null) && (
                  <div className="mt-4 p-3 bg-secondary/50 rounded-md">
                    <h4 className="font-semibold flex items-center gap-1"><Gauge size={16}/> AI Score: {startups.find(s => s.id === 'custom')?.score}/100</h4>
                    <p className="text-xs text-muted-foreground italic">{startups.find(s => s.id === 'custom')?.rationale}</p>
                  </div>
                )}
              </div>
            </CardContent>
          )}
        </Card>
      </TabsContent>
      
      <TabsContent value="match" className="space-y-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Users /> Smart Match Startups</CardTitle>
            <CardDescription>
             {user?.role === 'investor' ? "Discover startups that align with your investment criteria. Your profile details will be used for matching." : "This feature is available for investors."}
            </CardDescription>
          </CardHeader>
           {user?.role === 'investor' && (
            <CardContent>
              <Button onClick={handleSmartMatch} disabled={isLoadingMatch}>
                {isLoadingMatch ? <Skeleton className="h-5 w-5 rounded-full mr-2 animate-spin" /> : <Users className="mr-2 h-4 w-4" />}
                Find Matches
              </Button>
              {isLoadingMatch && <p className="text-sm text-muted-foreground mt-4">Finding matches...</p>}
              {matchedStartups.length > 0 && (
                <div className="mt-6 space-y-4">
                  <h3 className="text-xl font-semibold">Matching Startups:</h3>
                  {matchedStartups.map((match, index) => (
                    <Card key={index} className="bg-secondary/30">
                      <CardHeader>
                        <CardTitle>{match.startupProfile.split(',')[0].replace('Name: ','')}</CardTitle> {/* Simplistic name extraction */}
                        <CardDescription>Match Score: {(match.matchScore * 100).toFixed(0)}%</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm font-medium">Rationale:</p>
                        <p className="text-sm text-muted-foreground">{match.rationale}</p>
                        <p className="text-xs text-muted-foreground mt-2">Full Profile: {match.startupProfile}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
           )}
        </Card>
      </TabsContent>
    </Tabs>
  );
}
