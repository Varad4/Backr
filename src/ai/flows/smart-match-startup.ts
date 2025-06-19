'use server';

/**
 * @fileOverview AI-powered smart matching flow for startups and investors.
 *
 * - smartMatchStartup - A function that suggests investors matching a startup's criteria.
 * - SmartMatchStartupInput - The input type for the smartMatchStartup function.
 * - SmartMatchStartupOutput - The return type for the smartMatchStartup function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartMatchStartupInputSchema = z.object({
  startupProfile: z
    .string()
    .describe('Comprehensive details about the startup, including sector, stage, and funding requirements.'),
  investorCriteria: z
    .string()
    .describe('The investor criteria that could be used to compare against the startup profile.'),
});
export type SmartMatchStartupInput = z.infer<typeof SmartMatchStartupInputSchema>;

const SmartMatchStartupOutputSchema = z.object({
  suggestedInvestors: z
    .string()
    .describe('A list of suggested investors who are a good match for the startup, including reasons for the match.'),
});
export type SmartMatchStartupOutput = z.infer<typeof SmartMatchStartupOutputSchema>;

export async function smartMatchStartup(input: SmartMatchStartupInput): Promise<SmartMatchStartupOutput> {
  return smartMatchStartupFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartMatchStartupPrompt',
  input: {schema: SmartMatchStartupInputSchema},
  output: {schema: SmartMatchStartupOutputSchema},
  prompt: `You are an AI-powered matching engine that suggests investors for startups based on their profile and investor criteria.

  Startup Profile: {{{startupProfile}}}
  Investor Criteria: {{{investorCriteria}}}

  Based on the startup profile and investor criteria, suggest a list of investors who would be a good match for the startup. Explain why each investor is a good match.
  Format as bullet points.
  `,
});

const smartMatchStartupFlow = ai.defineFlow(
  {
    name: 'smartMatchStartupFlow',
    inputSchema: SmartMatchStartupInputSchema,
    outputSchema: SmartMatchStartupOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
