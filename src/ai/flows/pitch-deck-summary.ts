'use server';

/**
 * @fileOverview AI-driven summarization of pitch decks for efficient investor review.
 *
 * - pitchDeckSummary - A function that summarizes a pitch deck.
 * - PitchDeckSummaryInput - The input type for the pitchDeckSummary function.
 * - PitchDeckSummaryOutput - The return type for the pitchDeckSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PitchDeckSummaryInputSchema = z.object({
  pitchDeckDataUri: z
    .string()
    .describe(
      "The pitch deck as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type PitchDeckSummaryInput = z.infer<typeof PitchDeckSummaryInputSchema>;

const PitchDeckSummaryOutputSchema = z.object({
  summary: z.string().describe('The AI-generated summary of the pitch deck.'),
});
export type PitchDeckSummaryOutput = z.infer<typeof PitchDeckSummaryOutputSchema>;

export async function pitchDeckSummary(
  input: PitchDeckSummaryInput
): Promise<PitchDeckSummaryOutput> {
  return pitchDeckSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pitchDeckSummaryPrompt',
  input: {schema: PitchDeckSummaryInputSchema},
  output: {schema: PitchDeckSummaryOutputSchema},
  prompt: `You are an expert venture capital analyst.

You will be provided with a pitch deck in the form of a data URI. You will summarize the pitch deck, highlighting the key insights for an investor.

Pitch Deck: {{media url=pitchDeckDataUri}}`,
});

const pitchDeckSummaryFlow = ai.defineFlow(
  {
    name: 'pitchDeckSummaryFlow',
    inputSchema: PitchDeckSummaryInputSchema,
    outputSchema: PitchDeckSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
