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
import { searchWeb, searchScholar, searchPatents } from './leverage-knowledge-tool-access';
import type { AnalyzeSelectedSolutionInput, AnalyzeSelectedSolutionOutput } from '@/lib/types';
import { AnalyzeSelectedSolutionInputSchema, AnalyzeSelectedSolutionOutputSchema } from '@/lib/types';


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
  You MUST leverage the available tools (Google Search, Google Scholar, and patent databases) to inform your analysis. Search for market trends, competing technologies, and relevant research to provide a comprehensive analysis.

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

