'use server';

/**
 * @fileOverview A flow to generate a patent summary from a refined idea.
 *
 * - generatePatentSummary - A function that generates a patent summary.
 * - GeneratePatentSummaryInput - The input type for the generatePatentSummary function.
 * - PatentSummary - The return type for the generatePatentSummary function.
 */

import {ai} from '@/ai/genkit';
import { GeneratePatentSummaryInputSchema, PatentSummarySchema } from '@/lib/types';
import type { GeneratePatentSummaryInput, PatentSummary } from '@/lib/types';


export async function generatePatentSummary(
  input: GeneratePatentSummaryInput
): Promise<PatentSummary> {
  return generatePatentSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePatentSummaryPrompt',
  input: {schema: GeneratePatentSummaryInputSchema},
  output: {schema: PatentSummarySchema},
  prompt: `You are an expert patent agent. Based on the provided refined idea description, your task is to generate a draft summary suitable for a patent application.

The refined idea is the result of several cycles of problem-solving and refinement. Your output should be structured and professional.

Refined Idea:
{{{refinedIdea}}}

Please generate the following sections:
1.  **Title**: A concise, descriptive title for the patent.
2.  **Abstract**: A brief summary of the invention's main features and benefits.
3.  **Background**: A section describing the field of the invention and the problem it addresses.
4.  **Summary of the Invention**: A detailed summary that explains the invention, its components, and how it provides a novel solution to the problem.

Format your response as a JSON object.`,
});

const generatePatentSummaryFlow = ai.defineFlow(
  {
    name: 'generatePatentSummaryFlow',
    inputSchema: GeneratePatentSummaryInputSchema,
    outputSchema: PatentSummarySchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
