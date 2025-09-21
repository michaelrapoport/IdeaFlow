'use server';

/**
 * @fileOverview A flow that analyzes a selected solution, identifying benefits, risks,
 * tradeoffs, and additional problems it may introduce.
 *
 * - analyzeSelectedSolution - A function that analyzes the selected solution.
 * - AnalyzeSelectedSolutionInput - The input type for the analyzeSelectedSolution function.
 * - AnalyzeSelectedSolutionOutput - The return type for the analyzeSelectedSolution function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { searchWeb, searchScholar, searchPatents } from './leverage-knowledge-tool-access';

const AnalyzeSelectedSolutionInputSchema = z.object({
  ideaDescription: z.string().describe('The current idea description.'),
  problem: z.string().describe('The problem that the solution is intended to solve.'),
  solution: z.string().describe('The selected solution to analyze.'),
});
export type AnalyzeSelectedSolutionInput = z.infer<
  typeof AnalyzeSelectedSolutionInputSchema
>;

const AnalyzeSelectedSolutionOutputSchema = z.object({
  benefits: z.array(z.string()).describe('The key benefits of the solution.'),
  risks: z.array(z.string()).describe('The potential risks associated with the solution.'),
  tradeoffs: z
    .array(z.string())
    .describe('The tradeoffs involved in implementing the solution.'),
  additionalProblems:
    z.array(z.string()).describe('The additional problems introduced by the solution.'),
});
export type AnalyzeSelectedSolutionOutput = z.infer<
  typeof AnalyzeSelectedSolutionOutputSchema
>;

export async function analyzeSelectedSolution(
  input: AnalyzeSelectedSolutionInput
): Promise<AnalyzeSelectedSolutionOutput> {
  return analyzeSelectedSolutionFlow(input);
}

const analyzeSelectedSolutionPrompt = ai.definePrompt({
  name: 'analyzeSelectedSolutionPrompt',
  input: {schema: AnalyzeSelectedSolutionInputSchema},
  output: {schema: AnalyzeSelectedSolutionOutputSchema},
  tools: [searchWeb, searchScholar, searchPatents],
  prompt: `You are an expert analyst, skilled at identifying the potential impacts of a proposed solution.

  Given the following idea description, problem, and solution, analyze the solution and identify its key benefits, potential risks, tradeoffs, and any additional problems it might introduce.
  Leverage the available tools (Google Search, Google Scholar, and patent databases) to inform your analysis. Search for market trends, competing technologies, and relevant research to provide a comprehensive analysis.

  Idea Description: {{{ideaDescription}}}
  Problem: {{{problem}}}
  Solution: {{{solution}}}

  Format your response as a JSON object.`,
});

const analyzeSelectedSolutionFlow = ai.defineFlow(
  {
    name: 'analyzeSelectedSolutionFlow',
    inputSchema: AnalyzeSelectedSolutionInputSchema,
    outputSchema: AnalyzeSelectedSolutionOutputSchema,
  },
  async input => {
    const {output} = await analyzeSelectedSolutionPrompt(input);
    return output!;
  }
);
