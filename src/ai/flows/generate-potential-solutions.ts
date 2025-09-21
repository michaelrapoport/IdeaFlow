'use server';

/**
 * @fileOverview Generates potential solutions and finds related work for a given problem.
 *
 * - generatePotentialSolutions - A function that generates potential solutions and finds related work.
 * - GeneratePotentialSolutionsInput - The input type for the generatePotentialSolutions function.
 * - GeneratePotentialSolutionsOutput - The return type for the generatePotentialSolutions function.
 */

import {ai} from '@/ai/genkit';
import { searchWeb, searchPatents, searchScholar } from './leverage-knowledge-tool-access';
import type { GeneratePotentialSolutionsInput, GeneratePotentialSolutionsOutput } from '@/lib/types';
import { GeneratePotentialSolutionsInputSchema, GeneratePotentialSolutionsOutputSchema } from '@/lib/types';


export async function generatePotentialSolutions(
  input: GeneratePotentialSolutionsInput
): Promise<GeneratePotentialSolutionsOutput> {
  return generatePotentialSolutionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePotentialSolutionsPrompt',
  input: {schema: GeneratePotentialSolutionsInputSchema},
  output: {schema: GeneratePotentialSolutionsOutputSchema},
  tools: [searchWeb, searchPatents, searchScholar],
  prompt: `You are an expert innovation consultant.

  Given the following problem description related to a patent idea:

  Idea Description: {{{ideaDescription}}}
  Problem: {{{problemDescription}}}

  1.  Generate a list of 3-5 potential solutions to the problem. Your solutions should be creative and grounded in technical feasibility. For each solution, provide a 'noveltyScore' from 1 (not novel) to 10 (highly novel).
  2.  You MUST use the provided tools to search for existing patents, scholarly articles and web results related to the problem description. Your search should be thorough to uncover related work.
  3.  If you find relevant work, populate the 'relatedWork' array. For each item, include the title, a URL, a brief summary, and identify if it is a 'patent' or a 'publication' based on the tool you used. If you find no relevant work, return an empty array for 'relatedWork'.
  
  Format your response as a single JSON object.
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
