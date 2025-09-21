'use server';

/**
 * @fileOverview Generates potential solutions for a given problem related to a patent idea.
 *
 * - generatePotentialSolutions - A function that generates potential solutions.
 * - GeneratePotentialSolutionsInput - The input type for the generatePotentialSolutions function.
 * - GeneratePotentialSolutionsOutput - The return type for the generatePotentialSolutions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePotentialSolutionsInputSchema = z.object({
  problemDescription: z
    .string()
    .describe('The description of the problem to solve.'),
  ideaDescription: z
    .string()
    .describe('The overall idea description to provide context.'),
});
export type GeneratePotentialSolutionsInput = z.infer<
  typeof GeneratePotentialSolutionsInputSchema
>;

const GeneratePotentialSolutionsOutputSchema = z.object({
  solutions: z
    .array(z.string())
    .describe('An array of potential solutions to the problem.'),
});
export type GeneratePotentialSolutionsOutput = z.infer<
  typeof GeneratePotentialSolutionsOutputSchema
>;

export async function generatePotentialSolutions(
  input: GeneratePotentialSolutionsInput
): Promise<GeneratePotentialSolutionsOutput> {
  return generatePotentialSolutionsFlow(input);
}

const searchTool = ai.defineTool({
  name: 'search',
  description: 'Useful for searching for information about potential solutions, existing patents, and related technologies.',
  inputSchema: z.object({
    query: z.string().describe('The search query.'),
  }),
  outputSchema: z.string(),
},
async input => {
  // TODO: Implement search functionality here using Google Search, Scholar, and Patent Search.
  // This is just a placeholder; replace it with actual search implementation.
  return `Search results for: ${input.query} (This is a mock search result)`;
});

const prompt = ai.definePrompt({
  name: 'generatePotentialSolutionsPrompt',
  input: {schema: GeneratePotentialSolutionsInputSchema},
  output: {schema: GeneratePotentialSolutionsOutputSchema},
  tools: [searchTool],
  prompt: `You are an expert innovation consultant specializing in finding solutions to problems.

  Given the following problem description related to a patent idea:

  Idea Description: {{{ideaDescription}}}
  Problem: {{{problemDescription}}}

  Generate a list of potential solutions to the problem.  Use the search tool to research the problem and potential solutions, including existing patents and academic research, and incorporate them into your answer.
  Format your response as a JSON object with a "solutions" array of strings.

  Example:
  {
    "solutions": [
      "Solution 1 description.",
      "Solution 2 description.",
      "Solution 3 description."
    ]
  }
  `,
});

const generatePotentialSolutionsFlow = ai.defineFlow(
  {
    name: 'generatePotentialSolutionsFlow',
    inputSchema: GeneratePotentialSolutionsInputSchema,
    outputSchema: GeneratePotentialSolutionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
