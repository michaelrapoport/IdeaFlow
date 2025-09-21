'use server';

/**
 * @fileOverview A Genkit flow for finding existing solutions for a given patent idea.
 *
 * - findExistingSolutions - A function that finds existing ways an idea is being achieved.
 * - FindExistingSolutionsInput - The input type for the findExistingSolutions function.
 * - FindExistingSolutionsOutput - The return type for the findExistingSolutions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { searchWeb, searchScholar, searchPatents } from './leverage-knowledge-tool-access';

const FindExistingSolutionsInputSchema = z.object({
  ideaDescription: z
    .string()
    .describe('The description of the initial patent idea.'),
});
export type FindExistingSolutionsInput = z.infer<
  typeof FindExistingSolutionsInputSchema
>;

const ExistingSolutionSchema = z.object({
    title: z.string().describe('The name or title of the existing solution.'),
    description: z.string().describe('A brief description of how it works.'),
    type: z.enum(['product', 'research', 'patent', 'concept']).describe('The type of the existing solution.'),
});

const FindExistingSolutionsOutputSchema = z.object({
  existingSolutions: z
    .array(ExistingSolutionSchema)
    .describe('A list of existing solutions or ways the idea is currently being achieved. If none, return an empty array.'),
});
export type FindExistingSolutionsOutput = z.infer<
  typeof FindExistingSolutionsOutputSchema
>;

export async function findExistingSolutions(
  input: FindExistingSolutionsInput
): Promise<FindExistingSolutionsOutput> {
  return findExistingSolutionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'findExistingSolutionsPrompt',
  input: {schema: FindExistingSolutionsInputSchema},
  output: {schema: FindExistingSolutionsOutputSchema},
  tools: [searchWeb, searchScholar, searchPatents],
  prompt: `You are an expert in technology and innovation.
Given the following patent idea, your task is to identify and describe any existing ways this idea is currently being achieved.
Use the available tools to search for existing products, research papers, patents, or general concepts.

Idea Description: {{{ideaDescription}}}

If you find existing solutions, describe them. If you find no direct implementations, you can mention related concepts.
If no relevant existing solutions are found, return an empty array.
`,
});

const findExistingSolutionsFlow = ai.defineFlow(
  {
    name: 'findExistingSolutionsFlow',
    inputSchema: FindExistingSolutionsInputSchema,
    outputSchema: FindExistingSolutionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
