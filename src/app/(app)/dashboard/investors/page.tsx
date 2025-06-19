"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Briefcase, Users, Search } from "lucide-react";
import Image from "next/image";
import { useState } from 'react';
import { smartMatchStartup } from '@/ai/flows/smart-match-startup';
import { useAuth } from "@/contexts/user-context";
import { toast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

// Mock data for investors
const mockInvestors = [
  { id: '1', name: 'VC Ventures', focus: 'Early Stage SaaS, AI', ticket: '$100k - $500k', summary: 'Fueling the next generation of tech innovators.', imageUrl: 'https://placehold.co/100x100.png?text=VCV', dataAiHint: 'office building' },
  { id: '2', name: 'Impact Capital', focus: 'Social Impact, GreenTech', ticket: '$50k - $250k', summary: 'Investing in a sustainable and equitable future.', imageUrl: 'https://placehold.co/100x100.png?text=IC', dataAiHint: 'nature investment' },
  { id: '3', name: 'Angel Group One', focus: 'Seed Stage, HealthTech', ticket: '$25k - $100k', summary: 'Early believers in groundbreaking healthcare solutions.', imageUrl: 'https://placehold.co/100x100.png?text=AGO', dataAiHint: 'investor group' },
];

interface Investor {
  id: string;
  name: string;
  focus: string;
  ticket: string;
  summary: string;
  imageUrl: string;
  dataAiHint: string;
}

export default function InvestorsPage() {
  const { user } = useAuth();
  const [investors, setInvestors] = useState<Investor[]>(mockInvestors);
  const [isLoadingMatch, setIsLoadingMatch] = useState(false);
  const [suggestedInvestors, setSuggestedInvestors] = useState<string | null>(null);

  const handleSmartMatch = async () => {
    if (!user || user.role !== 'founder') {
      toast({ title: "Access Denied", description: "This feature is for startup founders.", variant: "destructive" });
      return;
    }
    // In a real app, startupProfile and investorCriteria would be more dynamic
    const startupProfile = "My startup is HealthSync AI, a Pre-seed HealthTech company focused on AI-powered diagnostics for rural healthcare. We need $75k.";
    const investorCriteria = "Investors interested in Seed/Pre-seed HealthTech or AI, with ticket sizes around $25k-$100k.";
    
    setIsLoadingMatch(true);
    setSuggestedInvestors(null);
    try {
      const result = await smartMatchStartup({ startupProfile, investorCriteria });
      setSuggestedInvestors(result.suggestedInvestors);
      toast({ title: "Smart Match Complete", description: "Found potential investor matches." });
    } catch (error) {
      console.error("Error with smart match (startup):", error);
      toast({ title: "Error", description: "Failed to perform smart match.", variant: "destructive" });
    } finally {
      setIsLoadingMatch(false);
    }
  };

  return (
    <Tabs defaultValue="browse" className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight mb-4 sm:mb-0">Investors</h1>
        <TabsList>
          <TabsTrigger value="browse">Browse All</TabsTrigger>
          <TabsTrigger value="match" disabled={user?.role !== 'founder'}>Smart Match</TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="browse" className="space-y-6">
        <div className="flex items-center gap-2">
          <Input placeholder="Search investors by name, focus..." className="max-w-sm" />
          <Button variant="outline"><Search className="mr-2 h-4 w-4" /> Search</Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {investors.map((investor) => (
            <Card key={investor.id} className="flex flex-col shadow-lg">
              <CardHeader className="items-center">
                <Image src={investor.imageUrl} alt={investor.name} width={100} height={100} className="rounded-full" data-ai-hint={investor.dataAiHint} />
                <CardTitle className="mt-4 text-center">{investor.name}</CardTitle>
                <CardDescription className="text-center">{investor.focus}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow text-center">
                <p className="text-sm text-muted-foreground">{investor.summary}</p>
                <p className="text-sm font-semibold mt-2">Ticket Size: {investor.ticket}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">View Profile</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </TabsContent>
      
      <TabsContent value="match" className="space-y-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Users /> Smart Match Investors</CardTitle>
            <CardDescription>
              {user?.role === 'founder' ? "Discover investors who align with your startup's profile and funding needs. Your profile details will be used for matching." : "This feature is available for startup founders."}
            </CardDescription>
          </CardHeader>
          {user?.role === 'founder' && (
            <CardContent>
              <Button onClick={handleSmartMatch} disabled={isLoadingMatch}>
                {isLoadingMatch ? <Skeleton className="h-5 w-5 rounded-full mr-2 animate-spin" /> : <Users className="mr-2 h-4 w-4" />}
                Find Investor Matches
              </Button>
              {isLoadingMatch && <p className="text-sm text-muted-foreground mt-4">Finding investor matches...</p>}
              {suggestedInvestors && (
                <div className="mt-6 space-y-2">
                  <h3 className="text-xl font-semibold">Suggested Investors:</h3>
                  <div className="prose prose-sm dark:prose-invert max-w-none bg-secondary/30 p-4 rounded-md">
                    {suggestedInvestors.split('\n').map((line, i) => (
                      line.startsWith('- ') || line.startsWith('* ') ? <p key={i} className="ml-4">{line}</p> : <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          )}
        </Card>
      </TabsContent>
    </Tabs>
  );
}
