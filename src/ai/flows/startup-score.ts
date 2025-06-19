'use server';
/**
 * @fileOverview Provides an AI-generated 'Startup Score' based on uploaded startup data.
 *
 * - startupScore - A function that generates a startup score.
 * - StartupScoreInput - The input type for the startupScore function.
 * - StartupScoreOutput - The return type for the startupScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StartupScoreInputSchema = z.object({
  startupData: z
    .string()
    .describe('Comprehensive data about the startup, including business plan, financial projections, and team information.'),
});
export type StartupScoreInput = z.infer<typeof StartupScoreInputSchema>;

const StartupScoreOutputSchema = z.object({
  startupScore: z
    .number()
    .describe('An overall score indicating the startups viability, from 0 to 100.'),
  rationale: z
    .string()
    .describe('The rationale behind the assigned score, including strengths and weaknesses.'),
});
export type StartupScoreOutput = z.infer<typeof StartupScoreOutputSchema>;

export async function startupScore(input: StartupScoreInput): Promise<StartupScoreOutput> {
  return startupScoreFlow(input);
}

const prompt = ai.definePrompt({
  name: 'startupScorePrompt',
  input: {schema: StartupScoreInputSchema},
  output: {schema: StartupScoreOutputSchema},
  prompt: `You are an expert venture capitalist, skilled at quickly assessing the viability of early-stage startups.

You will be provided with data about the startup, and you will assign a Startup Score from 0 to 100. A score of 70 or above indicates a promising startup worthy of investment.

In addition to the score, provide a brief rationale for the score, highlighting the startups strengths and weaknesses.

Startup Data: {{{startupData}}}`,
});

const startupScoreFlow = ai.defineFlow(
  {
    name: 'startupScoreFlow',
    inputSchema: StartupScoreInputSchema,
    outputSchema: StartupScoreOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
