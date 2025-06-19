"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth, type UserRole } from "@/contexts/user-context";
import { toast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UploadCloud } from "lucide-react";

const founderProfileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  companyName: z.string().min(2, "Company name is required."),
  sector: z.string().min(1, "Sector is required."),
  stage: z.string().min(1, "Startup stage is required."),
  mission: z.string().min(20, "Mission statement should be at least 20 characters.").max(500),
  website: z.string().url("Invalid URL.").optional().or(z.literal('')),
  // AI Score Metrics
  marketTrends: z.string().optional(),
  problemSignificance: z.string().optional(),
  founderExperience: z.string().optional(),
  teamStrength: z.string().optional(),
  technicalStrength: z.string().optional(),
  productReadiness: z.string().optional(),
  customerTraction: z.string().optional(),
  businessModel: z.string().optional(),
  fundingNeed: z.string().optional(),
  competitivePosition: z.string().optional(),
  aiAuditRisk: z.string().optional(),
  esgImpact: z.string().optional(),
  growthPotential: z.string().optional(),
});

const investorProfileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  investmentFocus: z.string().min(1, "Investment focus is required."),
  preferredStage: z.string().min(1, "Preferred stage is required."),
  ticketSize: z.string().min(1, "Ticket size is required."),
  bio: z.string().min(20, "Bio should be at least 20 characters.").max(500),
  linkedin: z.string().url("Invalid LinkedIn URL.").optional().or(z.literal('')),
});

type FounderProfileValues = z.infer<typeof founderProfileSchema>;
type InvestorProfileValues = z.infer<typeof investorProfileSchema>;

const aiScoreMetrics = [
  { group: 'Market', fields: [
    { name: 'marketTrends', label: 'Market Trends & Size', description: 'Describe the market size, growth, and trends.' },
    { name: 'problemSignificance', label: 'Problem Significance & Impact', description: 'How significant and impactful is the problem you are solving?' },
  ]},
  { group: 'Team', fields: [
    { name: 'founderExperience', label: 'Founder Experience & Domain Fit', description: 'Describe the founder\'s experience and domain fit.' },
    { name: 'teamStrength', label: 'Team Strength & Complementarity', description: 'Highlight the team\'s strengths and complementarity.' },
  ]},
  { group: 'Technology & Product', fields: [
    { name: 'technicalStrength', label: 'Technical Strength & IP', description: 'Describe your technical strength and intellectual property.' },
    { name: 'productReadiness', label: 'Product Readiness & Usability', description: 'How ready and usable is your product?' },
  ]},
  { group: 'Traction & Business', fields: [
    { name: 'customerTraction', label: 'Customer Traction & Stage', description: 'Describe your customer traction and current stage.' },
    { name: 'businessModel', label: 'Business Model Viability', description: 'Explain your business model, CAC:LTV, and revenue model.' },
    { name: 'fundingNeed', label: 'Funding Need & Scalability', description: 'What is your funding need and scalability potential?' },
    { name: 'competitivePosition', label: 'Competitive Position & Moat', description: 'Describe your competitive position and moat.' },
  ]},
  { group: 'Risk & Impact', fields: [
    { name: 'aiAuditRisk', label: 'AI-Audit Risk & Quality Score', description: 'Describe any AI audit risks and quality.' },
    { name: 'esgImpact', label: 'ESG/Impact Metrics (Optional)', description: 'Describe your ESG/impact metrics (optional).' },
    { name: 'growthPotential', label: 'Growth Potential & Network Signals', description: 'Describe your growth potential and network signals.' },
  ]},
];

export default function ProfilePage() {
  const { user, updateUser } = useAuth();

  const commonFields = {
    name: user?.name || "",
  };

  // Conditionally initialize form based on user role
  let form;
  if (user?.role === 'founder') {
    form = useForm<FounderProfileValues>({
      resolver: zodResolver(founderProfileSchema),
      defaultValues: {
        ...commonFields,
        companyName: "", sector: "", stage: "", mission: "", website: "",
        marketTrends: "", problemSignificance: "", founderExperience: "", teamStrength: "",
        technicalStrength: "", productReadiness: "", customerTraction: "", businessModel: "",
        fundingNeed: "", competitivePosition: "", aiAuditRisk: "", esgImpact: "", growthPotential: ""
      },
    });
  } else {
    form = useForm<InvestorProfileValues>({
      resolver: zodResolver(investorProfileSchema),
      defaultValues: {
        ...commonFields,
        investmentFocus: "", preferredStage: "", ticketSize: "", bio: "", linkedin: ""
      },
    });
  }

  // TODO: Populate form with existing user data if available on mount

  function onSubmit(values: FounderProfileValues | InvestorProfileValues) {
    updateUser({name: values.name, ...values}); // Update general name and role-specific fields
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved.",
    });
  }

  const getInitials = (name?: string) => {
    if (!name) return "U";
    return name.split(" ").map((n) => n[0]).join("").toUpperCase();
  };

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Your Profile</CardTitle>
          <CardDescription>Manage your personal and professional information.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center md:items-start md:flex-row gap-8 mb-8">
            <div className="flex flex-col items-center gap-2">
              <Avatar className="h-24 w-24">
                <AvatarImage src={`https://placehold.co/100x100.png?text=${getInitials(user?.name)}`} alt={user?.name || "User"} data-ai-hint="profile picture"/>
                <AvatarFallback>{getInitials(user?.name)}</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm">
                <UploadCloud className="mr-2 h-4 w-4" /> Upload Photo
              </Button>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold">{user?.name || user?.email}</h2>
              <p className="text-muted-foreground capitalize">{user?.role}</p>
              <p className="text-sm text-muted-foreground mt-1">{user?.email}</p>
            </div>
          </div>

          {user?.role === 'founder' && (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your full name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your company's name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="sector"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Sector</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your startup's sector" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="fintech">FinTech</SelectItem>
                          <SelectItem value="healthtech">HealthTech</SelectItem>
                          <SelectItem value="edtech">EdTech</SelectItem>
                          <SelectItem value="saas">SaaS</SelectItem>
                          <SelectItem value="ecommerce">E-commerce</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stage"
                  render={({ field }) => (
                     <FormItem>
                      <FormLabel>Startup Stage</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your startup's current stage" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="idea">Idea</SelectItem>
                          <SelectItem value="pre-seed">Pre-seed</SelectItem>
                          <SelectItem value="seed">Seed</SelectItem>
                          <SelectItem value="series-a">Series A</SelectItem>
                          <SelectItem value="growth">Growth</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="mission"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Mission</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Describe your company's mission (max 500 characters)" {...field} />
                      </FormControl>
                       <FormDescription>
                         A brief overview of your company's goals and values.
                       </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="website"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Website</FormLabel>
                      <FormControl>
                        <Input placeholder="https://yourcompany.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* AI Score Metrics Section */}
                <div className="mt-8 space-y-6">
                  <Card className="shadow-md">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">⚖️ Comprehensive Evaluation Parameters</CardTitle>
                      <CardDescription>
                        Please provide details for each parameter. These will be used for your AI Score.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      {aiScoreMetrics.map((section) => (
                        <div key={section.group} className="space-y-4">
                          <h3 className="text-lg font-semibold border-b pb-1 mb-2">{section.group}</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {section.fields.map((field) => (
                              <FormField
                                key={field.name}
                                control={form.control}
                                name={field.name as any}
                                render={({ field: f }) => (
                                  <FormItem>
                                    <FormLabel>{field.label}</FormLabel>
                                    <FormControl>
                                      <Textarea placeholder={field.description} {...f} rows={3} />
                                    </FormControl>
                                    <FormDescription>{field.description}</FormDescription>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
                <Button type="submit" className="bg-primary hover:bg-primary/90">Save Changes</Button>
              </form>
            </Form>
          )}

          {user?.role === 'investor' && (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your full name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="investmentFocus"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Investment Focus (Sectors)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., SaaS, AI, FinTech" {...field} />
                      </FormControl>
                      <FormDescription>
                         Comma-separated list of sectors you are interested in.
                       </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="preferredStage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred Investment Stage</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select preferred stages" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="pre-seed">Pre-seed</SelectItem>
                          <SelectItem value="seed">Seed</SelectItem>
                          <SelectItem value="series-a">Series A</SelectItem>
                          <SelectItem value="any">Any Stage</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="ticketSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Typical Ticket Size</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., $50k - $250k" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="bio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bio / Investment Thesis</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell us about yourself and your investment approach (max 500 characters)" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="linkedin"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>LinkedIn Profile URL</FormLabel>
                      <FormControl>
                        <Input placeholder="https://linkedin.com/in/yourprofile" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="bg-primary hover:bg-primary/90">Save Changes</Button>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
