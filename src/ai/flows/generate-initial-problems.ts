'use server';

/**
 * @fileOverview A Genkit flow for generating initial problems associated with a patent idea.
 *
 * - generateInitialProblems - A function that generates a list of potential problems for a given patent idea.
 * - GenerateInitialProblemsInput - The input type for the generateInitialProblems function.
 * - GenerateInitialProblemsOutput - The return type for the generateInitialProblems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialProblemsInputSchema = z.object({
  ideaDescription: z
    .string()
    .describe('The description of the initial patent idea.'),
});
export type GenerateInitialProblemsInput = z.infer<
  typeof GenerateInitialProblemsInputSchema
>;

const GenerateInitialProblemsOutputSchema = z.object({
  problems: z
    .array(z.string())
    .describe('A list of potential problems associated with the patent idea.'),
});
export type GenerateInitialProblemsOutput = z.infer<
  typeof GenerateInitialProblemsOutputSchema
>;

export async function generateInitialProblems(
  input: GenerateInitialProblemsInput
): Promise<GenerateInitialProblemsOutput> {
  return generateInitialProblemsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialProblemsPrompt',
  input: {schema: GenerateInitialProblemsInputSchema},
  output: {schema: GenerateInitialProblemsOutputSchema},
  prompt: `You are an expert in identifying potential problems and challenges
associated with new patent ideas. Given the following idea description,
your task is to generate a comprehensive list of potential problems that
need to be overcome to successfully implement this invention.

Idea Description: {{{ideaDescription}}}

Consider technical challenges, market adoption hurdles, regulatory issues,
manufacturing difficulties, and any other potential roadblocks.

Please provide a detailed list of problems.

Problems:`,
});

const generateInitialProblemsFlow = ai.defineFlow(
  {
    name: 'generateInitialProblemsFlow',
    inputSchema: GenerateInitialProblemsInputSchema,
    outputSchema: GenerateInitialProblemsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
