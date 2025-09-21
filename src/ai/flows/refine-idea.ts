'use server';

/**
 * @fileOverview A Genkit flow for refining a patent idea based on existing solutions.
 *
 * - refineIdea - A function that refines a patent idea.
 * - RefineIdeaInput - The input type for the refineIdea function.
 * - RefineIdeaOutput - The return type for the refineIdea function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExistingSolutionSchema = z.object({
    title: z.string().describe('The name or title of the existing solution.'),
    description: z.string().describe('A brief description of how it works.'),
    type: z.enum(['product', 'research', 'patent', 'concept']).describe('The type of the existing solution.'),
});

const RefineIdeaInputSchema = z.object({
  ideaDescription: z.string().describe('The initial patent idea to refine.'),
  existingSolutions: z.array(ExistingSolutionSchema).describe('A list of existing solutions or concepts related to the idea.'),
});
export type RefineIdeaInput = z.infer<typeof RefineIdeaInputSchema>;

const RefineIdeaOutputSchema = z.object({
  refinedIdea: z.string().describe('The refined and improved patent idea.'),
});
export type RefineIdeaOutput = z.infer<typeof RefineIdeaOutputSchema>;

export async function refineIdea(input: RefineIdeaInput): Promise<RefineIdeaOutput> {
  return refineIdeaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineIdeaPrompt',
  input: { schema: RefineIdeaInputSchema },
  output: { schema: RefineIdeaOutputSchema },
  prompt: `You are an expert patent attorney and inventor.
Your task is to refine the given patent idea based on the provided list of existing solutions.
Analyze the initial idea and the existing work, then generate a more specific, novel, and defensible version of the idea.

Initial Idea:
{{{ideaDescription}}}

Existing Solutions and Concepts:
{{#each existingSolutions}}
- [{{type}}] {{{title}}}: {{{description}}}
{{/each}}
{{#if (eq existingSolutions.length 0)}}
No direct existing solutions were found. This suggests the idea may be highly novel, but also consider if it's feasible. Focus on clarifying the core invention.
{{/if}}

Based on this, provide a refined idea. The refined idea should clearly state what makes it different from the existing solutions.
Focus on a specific, novel mechanism or application.
`,
});

const refineIdeaFlow = ai.defineFlow(
  {
    name: 'refineIdeaFlow',
    inputSchema: RefineIdeaInputSchema,
    outputSchema: RefineIdeaOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
