'use server';

/**
 * @fileOverview A Genkit flow for defining and explaining a word.
 *
 * - defineWord - A function that defines a word.
 * - explainWord - A function that explains a word.
 * - WordInput - The input type for the define and explain functions.
 * - WordOutput - The return type for the define and explain functions.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const WordInputSchema = z.object({
  word: z.string().describe('The word to define or explain.'),
  context: z.string().describe('The context in which the word is used.'),
});
export type WordInput = z.infer<typeof WordInputSchema>;

const WordOutputSchema = z.object({
  result: z.string().describe('The definition or explanation of the word.'),
});
export type WordOutput = z.infer<typeof WordOutputSchema>;

const definePrompt = ai.definePrompt({
  name: 'defineWordPrompt',
  input: { schema: WordInputSchema },
  output: { schema: WordOutputSchema },
  prompt: `Define the word "{{word}}" in the context of: "{{context}}". Provide a concise definition.`,
});

const explainPrompt = ai.definePrompt({
  name: 'explainWordPrompt',
  input: { schema: WordInputSchema },
  output: { schema: WordOutputSchema },
  prompt: `Explain the word "{{word}}" in the context of: "{{context}}". Provide a detailed explanation.`,
});

const defineWordFlow = ai.defineFlow(
  {
    name: 'defineWordFlow',
    inputSchema: WordInputSchema,
    outputSchema: WordOutputSchema,
  },
  async (input) => {
    const { output } = await definePrompt(input);
    return output!;
  }
);

const explainWordFlow = ai.defineFlow(
  {
    name: 'explainWordFlow',
    inputSchema: WordInputSchema,
    outputSchema: WordOutputSchema,
  },
  async (input) => {
    const { output } = await explainPrompt(input);
    return output!;
  }
);

export async function defineWord(input: WordInput): Promise<WordOutput> {
  return defineWordFlow(input);
}

export async function explainWord(input: WordInput): Promise<WordOutput> {
  return explainWordFlow(input);
}
