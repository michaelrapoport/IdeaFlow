'use server';

/**
 * @fileOverview Generates potential solutions and finds related work for a given problem.
 *
 * - generatePotentialSolutions - A function that generates potential solutions and finds related work.
 * - GeneratePotentialSolutionsInput - The input type for the generatePotentialSolutions function.
 * - GeneratePotentialSolutionsOutput - The return type for the generatePotentialSolutions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { searchPatents, searchScholar } from './leverage-knowledge-tool-access';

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

const RelatedWorkSchema = z.object({
  title: z.string().describe('The title of the patent or publication.'),
  url: z.string().url().describe('The URL to the patent or publication.'),
  summary: z.string().describe('A brief summary of the patent or publication.'),
  type: z.enum(['patent', 'publication']).describe('The type of related work.'),
});

const GeneratePotentialSolutionsOutputSchema = z.object({
  solutions: z
    .array(z.string())
    .describe('An array of potential solutions to the problem.'),
  relatedWork: z
    .array(RelatedWorkSchema)
    .describe(
      'An array of related patents or scholarly publications. If none are found, return an empty array.'
    ),
});
export type GeneratePotentialSolutionsOutput = z.infer<
  typeof GeneratePotentialSolutionsOutputSchema
>;

export async function generatePotentialSolutions(
  input: GeneratePotentialSolutionsInput
): Promise<GeneratePotentialSolutionsOutput> {
  return generatePotentialSolutionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePotentialSolutionsPrompt',
  input: {schema: GeneratePotentialSolutionsInputSchema},
  output: {schema: GeneratePotentialSolutionsOutputSchema},
  tools: [searchPatents, searchScholar],
  prompt: `You are an expert innovation consultant.

  Given the following problem description related to a patent idea:

  Idea Description: {{{ideaDescription}}}
  Problem: {{{problemDescription}}}

  1.  Generate a list of 3-5 potential solutions to the problem.
  2.  Use the provided tools to search for existing patents and scholarly articles related to the problem description. Your search should be thorough.
  3.  If you find relevant work, populate the 'relatedWork' array. For each item, identify if it is a 'patent' or a 'publication' based on the tool you used. If you find no relevant work, return an empty array for 'relatedWork'.
  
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
