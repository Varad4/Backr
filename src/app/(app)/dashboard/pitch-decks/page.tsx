"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, UploadCloud, ListChecks, Eye, Brain } from "lucide-react";
import { useState, useRef, type ChangeEvent } from 'react';
import { pitchDeckSummary as aiPitchDeckSummary } from '@/ai/flows/pitch-deck-summary';
import { toast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

interface PitchDeck {
  id: string;
  name: string;
  status: 'Uploaded' | 'Under Review' | 'Feedback Sent' | 'Summarized';
  summary?: string;
  uploadDate: string;
  file?: File;
}

const mockPitchDecks: PitchDeck[] = [
  { id: '1', name: 'My Awesome Pitch v1.pdf', status: 'Summarized', summary: 'This pitch deck outlines a revolutionary new SaaS product targeting small businesses, with strong financial projections and an experienced team...', uploadDate: '2024-07-15' },
  { id: '2', name: 'Project Phoenix Deck.pptx', status: 'Under Review', uploadDate: '2024-07-20' },
  { id: '3', name: 'InnovateX Pitch.pdf', status: 'Uploaded', uploadDate: '2024-07-22' },
];

export default function PitchDecksPage() {
  const [pitchDecks, setPitchDecks] = useState<PitchDeck[]>(mockPitchDecks);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      toast({ title: "No File Selected", description: "Please select a pitch deck file to upload.", variant: "destructive" });
      return;
    }
    const newDeck: PitchDeck = {
      id: (pitchDecks.length + 1).toString(),
      name: selectedFile.name,
      status: 'Uploaded',
      uploadDate: new Date().toISOString().split('T')[0],
      file: selectedFile,
    };
    setPitchDecks(prev => [newDeck, ...prev]);
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = ""; // Reset file input
    toast({ title: "Upload Successful", description: `${newDeck.name} has been uploaded.` });
  };

  const handleGetSummary = async (deckId: string) => {
    const deck = pitchDecks.find(d => d.id === deckId);
    if (!deck || !deck.file) {
      toast({ title: "Error", description: "Pitch deck file not found for summarization.", variant: "destructive" });
      return;
    }

    setIsLoadingSummary(prev => ({ ...prev, [deckId]: true }));
    try {
      const reader = new FileReader();
      reader.readAsDataURL(deck.file);
      reader.onloadend = async () => {
        const base64data = reader.result as string;
        if (!base64data) {
          throw new Error("Failed to read file as data URI.");
        }
        const result = await aiPitchDeckSummary({ pitchDeckDataUri: base64data });
        setPitchDecks(prev => prev.map(d => d.id === deckId ? { ...d, summary: result.summary, status: 'Summarized' } : d));
        toast({ title: "Summary Generated", description: `AI summary created for ${deck.name}.` });
      };
      reader.onerror = (error) => {
        throw new Error("File reading error: " + error);
      }
    } catch (error) {
      console.error("Error generating pitch deck summary:", error);
      toast({ title: "Error", description: "Failed to generate AI summary.", variant: "destructive" });
    } finally {
      // Setting loading to false is handled in onloadend/onerror to ensure it happens after async filereader ops
      // However, if an error occurs before that, it might not be set. Adding a failsafe.
      setTimeout(() => setIsLoadingSummary(prev => ({ ...prev, [deckId]: false })), 500);
    }
  };
  
  const getStatusColor = (status: PitchDeck['status']) => {
    switch(status) {
      case 'Uploaded': return 'text-blue-500';
      case 'Under Review': return 'text-yellow-500';
      case 'Feedback Sent': return 'text-green-500';
      case 'Summarized': return 'text-purple-500';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <Tabs defaultValue="manage" className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight mb-4 sm:mb-0">Pitch Decks</h1>
        <TabsList>
          <TabsTrigger value="manage">Manage Decks</TabsTrigger>
          <TabsTrigger value="upload">Upload New</TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="manage" className="space-y-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ListChecks /> Submitted Decks & Progress</CardTitle>
            <CardDescription>Track the status and feedback for your pitch decks.</CardDescription>
          </CardHeader>
          <CardContent>
            {pitchDecks.length === 0 && <p className="text-muted-foreground">No pitch decks uploaded yet.</p>}
            <div className="space-y-4">
              {pitchDecks.map(deck => (
                <Card key={deck.id} className="bg-secondary/30">
                  <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
                    <div>
                      <CardTitle className="text-lg">{deck.name}</CardTitle>
                      <CardDescription>Uploaded: {new Date(deck.uploadDate).toLocaleDateString()}</CardDescription>
                    </div>
                    <div className={`text-sm font-medium px-2 py-1 rounded-md ${getStatusColor(deck.status)} bg-background`}>{deck.status}</div>
                  </CardHeader>
                  <CardContent className="pb-3">
                    <Progress value={deck.status === 'Uploaded' ? 25 : deck.status === 'Under Review' ? 50 : deck.status === 'Summarized' ? 75 : 100} className="h-2 mb-2" />
                    {deck.summary && (
                       <div className="mt-2 p-3 bg-background/70 rounded-md">
                         <h4 className="text-sm font-semibold flex items-center gap-1"><Brain size={14}/> AI Summary:</h4>
                         <p className="text-xs text-muted-foreground italic truncate hover:whitespace-normal">{deck.summary}</p>
                       </div>
                    )}
                  </CardContent>
                  <CardFooter className="gap-2">
                    <Button variant="outline" size="sm"><Eye className="mr-2 h-4 w-4" />View Details</Button>
                    {deck.status === 'Uploaded' && deck.file && (
                      <Button 
                        variant="default" 
                        size="sm" 
                        onClick={() => handleGetSummary(deck.id)}
                        disabled={isLoadingSummary[deck.id]}
                        className="bg-primary hover:bg-primary/90"
                      >
                        {isLoadingSummary[deck.id] ? <Skeleton className="h-4 w-4 rounded-full animate-spin mr-2" /> : <Brain className="mr-2 h-4 w-4" />}
                        Get AI Summary
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="upload" className="space-y-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><UploadCloud /> Upload New Pitch Deck</CardTitle>
            <CardDescription>Share your pitch deck with the Crowd network. (PDF, PPTX supported)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed rounded-lg border-muted-foreground/50 hover:border-primary transition-colors">
              <UploadCloud className="w-12 h-12 text-muted-foreground mb-3" />
              <Input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange} 
                accept=".pdf,.pptx" 
                className="hidden" 
                id="pitchDeckUpload"
              />
              <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                Choose File
              </Button>
              {selectedFile && <p className="mt-3 text-sm text-muted-foreground">Selected: {selectedFile.name}</p>}
               <p className="text-xs text-muted-foreground mt-2">Max file size: 10MB. PDF or PPTX.</p>
            </div>
            <Button onClick={handleUpload} disabled={!selectedFile} className="w-full bg-primary hover:bg-primary/90">
              <UploadCloud className="mr-2 h-4 w-4" /> Upload Deck
            </Button>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
