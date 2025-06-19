'use server';

/**
 * @fileOverview AI-driven summaries of conversations.
 *
 * - conversationSummary - A function that handles the conversation summary process.
 * - ConversationSummaryInput - The input type for the conversationSummary function.
 * - ConversationSummaryOutput - The return type for the conversationSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConversationSummaryInputSchema = z.object({
  conversation: z
    .string()
    .describe('The complete conversation text to be summarized.'),
});

export type ConversationSummaryInput = z.infer<typeof ConversationSummaryInputSchema>;

const ConversationSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the conversation.'),
});

export type ConversationSummaryOutput = z.infer<typeof ConversationSummaryOutputSchema>;

export async function conversationSummary(input: ConversationSummaryInput): Promise<ConversationSummaryOutput> {
  return conversationSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'conversationSummaryPrompt',
  input: {schema: ConversationSummaryInputSchema},
  output: {schema: ConversationSummaryOutputSchema},
  prompt: `Summarize the following conversation, extracting the key discussion points:\n\n{{{conversation}}}`,
});

const conversationSummaryFlow = ai.defineFlow(
  {
    name: 'conversationSummaryFlow',
    inputSchema: ConversationSummaryInputSchema,
    outputSchema: ConversationSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
