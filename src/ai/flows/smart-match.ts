'use server';

/**
 * @fileOverview Smart matching flow to connect investors with relevant startups based on investment criteria.
 *
 * - smartMatchInvestor - A function that suggests startups matching an investor's criteria.
 * - SmartMatchInvestorInput - The input type for the smartMatchInvestor function.
 * - SmartMatchInvestorOutput - The return type for the smartMatchInvestor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartMatchInvestorInputSchema = z.object({
  investorProfile: z
    .string()
    .describe('The investor profile, including investment criteria like sector, stage, and interest.'),
  startupProfiles: z.array(z.string()).describe('An array of startup profiles to evaluate.'),
});
export type SmartMatchInvestorInput = z.infer<typeof SmartMatchInvestorInputSchema>;

const SmartMatchInvestorOutputSchema = z.array(
  z.object({
    startupProfile: z.string().describe('The startup profile that matches the investor.'),
    matchScore: z.number().describe('A score indicating the strength of the match (0-1).'),
    rationale: z.string().describe('Explanation of why the startup is a good match for the investor.'),
  })
);
export type SmartMatchInvestorOutput = z.infer<typeof SmartMatchInvestorOutputSchema>;

export async function smartMatchInvestor(input: SmartMatchInvestorInput): Promise<SmartMatchInvestorOutput> {
  return smartMatchInvestorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartMatchInvestorPrompt',
  input: {schema: SmartMatchInvestorInputSchema},
  output: {schema: SmartMatchInvestorOutputSchema},
  prompt: `You are an AI-powered matching engine connecting investors with startups.

  Given the following investor profile:
  {{investorProfile}}

  And the following startup profiles:
  {{#each startupProfiles}}
  - {{{this}}}
  {{/each}}

  Evaluate each startup profile and determine how well it matches the investor's criteria.
  Provide a match score between 0 and 1, and a rationale for each match.

  Return a JSON array of matching startups, including the startup profile, match score, and rationale.
  Ensure the output conforms to the SmartMatchInvestorOutputSchema.
  `,
});

const smartMatchInvestorFlow = ai.defineFlow(
  {
    name: 'smartMatchInvestorFlow',
    inputSchema: SmartMatchInvestorInputSchema,
    outputSchema: SmartMatchInvestorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
