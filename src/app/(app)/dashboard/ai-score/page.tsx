"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Gauge, Users, Briefcase, TrendingUp, AlertTriangle, BarChart, Zap, Shield, Leaf, Network } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';

// Mock data for sub-scores
const mockSubScores = [
  { name: 'Market Trends & Size', score: 85 },
  { name: 'Problem Impact', score: 90 },
  { name: 'Founders & Team', score: 75 },
  { name: 'Tech/IP Strength', score: 80 },
  { name: 'Product Readiness', score: 70 },
  { name: 'Traction & Stage', score: 65 },
  { name: 'Business Model', score: 75 },
  { name: 'Funding Scalability', score: 60 },
  { name: 'Competitive Moat', score: 70 },
  { name: 'AI-Audit Quality', score: 85 },
  { name: 'ESG/Impact', score: 50 },
  { name: 'Growth & Network Signals', score: 55 },
];

// Weights for each metric
const weights = {
  'Market Trends & Size': 12,
  'Problem Impact': 10,
  'Founders & Team': 12,
  'Tech/IP Strength': 10,
  'Product Readiness': 10,
  'Traction & Stage': 10,
  'Business Model': 10,
  'Funding Scalability': 8,
  'Competitive Moat': 8,
  'AI-Audit Quality': 6,
  'ESG/Impact': 2,
  'Growth & Network Signals': 2,
};

// Calculate composite score
const calculateCompositeScore = (scores: typeof mockSubScores) => {
  return scores.reduce((acc, { name, score }) => acc + (score * weights[name as keyof typeof weights]) / 100, 0);
};

export default function AIScorePage() {
  const [activeTab, setActiveTab] = useState('overview');
  const compositeScore = calculateCompositeScore(mockSubScores);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">AI Score</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Gauge /> Comprehensive Evaluation</CardTitle>
          <CardDescription>Holistic assessment across 13 dimensions</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <div className="flex flex-col items-center">
                <h2 className="text-2xl font-bold mb-4">Composite Score: {compositeScore.toFixed(1)}</h2>
                <ResponsiveContainer width="100%" height={400}>
                  <RadarChart data={mockSubScores}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="name" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar name="Score" dataKey="score" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </TabsContent>
            <TabsContent value="details">
              <div className="space-y-4">
                {mockSubScores.map(({ name, score }) => (
                  <div key={name} className="flex justify-between items-center">
                    <span>{name}</span>
                    <div className="w-1/2 bg-gray-200 rounded-full h-2.5">
                      <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${score}%` }}></div>
                    </div>
                    <span>{score}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
} 