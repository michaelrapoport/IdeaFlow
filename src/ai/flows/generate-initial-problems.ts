'use server';

/**
 * @fileOverview A Genkit flow for generating initial problems associated with a patent idea.
 *
 * - generateInitialProblems - A function that generates a list of potential problems for a given patent idea.
 * - GenerateInitialProblemsInput - The input type for the generateInitialProblems function.
 * - GenerateInitialProblemsOutput - The return type for the generateInitialProblems function.
 */

import {ai} from '@/ai/genkit';
import { searchWeb, searchScholar, searchPatents } from './leverage-knowledge-tool-access';
import type { GenerateInitialProblemsInput, GenerateInitialProblemsOutput } from '@/lib/types';
import { GenerateInitialProblemsInputSchema, GenerateInitialProblemsOutputSchema } from '@/lib/types';


export async function generateInitialProblems(
  input: GenerateInitialProblemsInput
): Promise<GenerateInitialProblemsOutput> {
  return generateInitialProblemsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialProblemsPrompt',
  input: {schema: GenerateInitialProblemsInputSchema},
  output: {schema: GenerateInitialProblemsOutputSchema},
  tools: [searchWeb, searchScholar, searchPatents],
  prompt: `You are an expert in identifying potential problems and challenges
associated with new patent ideas. Given the following idea description,
your task is to generate a comprehensive list of potential problems that
need to be overcome to successfully implement this invention.

You MUST use your tools to research the idea and uncover non-obvious problems.
Look for technical challenges, market adoption hurdles, regulatory issues,
manufacturing difficulties, and any other potential roadblocks.

For each problem you identify, provide a concise description and an 'impactScore' from 1 (low impact) to 10 (high impact). The impact score should reflect how critical solving this problem is to the idea's success.

Idea Description: {{{ideaDescription}}}

Format your response as a JSON object with a 'problems' array.`,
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
