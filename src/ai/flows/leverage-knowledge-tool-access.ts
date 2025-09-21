'use server';
/**
 * @fileOverview This file defines Genkit flows to leverage knowledge tools for patent idea refinement.
 *
 * The flow allows GenAI to access knowledge tools like Google Search,
 * Google Scholar, and a patent search to enrich its responses when finding problems,
 * solutions, and analyzing benefits/risks/tradeoffs.
 *
 * - generateProblems - A function that generates initial problems for a given idea description.
 * - generateSolutions - A function that generates solutions for a given problem related to the idea description.
 * - analyzeSolution - A function that analyzes a proposed solution, identifying benefits, risks, tradeoffs, and additional problems.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { AnalyzeSolutionInputSchema, AnalyzeSolutionOutputSchema, GenerateProblemsInputSchema, GenerateProblemsOutputSchema, GenerateSolutionsInputSchema, GenerateSolutionsOutputSchema } from '@/lib/types';
import type { GenerateProblemsInput, GenerateProblemsOutput, GenerateSolutionsInput, GenerateSolutionsOutput, AnalyzeSolutionInput, AnalyzeSolutionOutput } from '@/lib/types';


// Define tool schemas and implementations
export const searchWeb = ai.defineTool({
  name: 'searchWeb',
  description: 'Performs a web search using Google Search and returns relevant results.',
  inputSchema: z.object({
    query: z.string().describe('The search query to use.'),
  }),
  outputSchema: z.string(), // Assuming the search returns a text summary
}, async (input) => {
  // Placeholder for actual Google Search API call
  return `Search results for: ${input.query} (This is a simulated result)`;
});

export const searchScholar = ai.defineTool({
  name: 'searchScholar',
  description: 'Searches Google Scholar for academic papers and research related to the query.',
  inputSchema: z.object({
    query: z.string().describe('The search query for academic papers.'),
  }),
  outputSchema: z.string(),
}, async (input) => {
  // Placeholder for actual Google Scholar API call
  return `Scholar results for: ${input.query} (This is a simulated result)`;
});

export const searchPatents = ai.defineTool({
  name: 'searchPatents',
  description: 'Searches a patent database for existing patents related to the idea or solution.',
  inputSchema: z.object({
    query: z.string().describe('The search query for patents.'),
  }),
  outputSchema: z.string(),
}, async (input) => {
  // Placeholder for actual patent database search API call
  return `Patent search results for: ${input.query} (This is a simulated result)`;
});

// Define prompts
const generateProblemsPrompt = ai.definePrompt({
  name: 'generateProblemsPrompt',
  input: {schema: GenerateProblemsInputSchema},
  output: {schema: GenerateProblemsOutputSchema},
  tools: [searchWeb, searchScholar, searchPatents],
  prompt: `Given the following patent idea description:\n\n{{ideaDescription}}\n\nGenerate a list of potential problems that need to be overcome to make this idea a successful patent. Use the available tools to enrich the response with relevant information related to the idea. Consider using the tools to search for existing solutions, market trends, and related concepts, and incorporate that information into the identification of problems.`,
});

const generateSolutionsPrompt = ai.definePrompt({
  name: 'generateSolutionsPrompt',
  input: {schema: GenerateSolutionsInputSchema},
  output: {schema: GenerateSolutionsOutputSchema},
  tools: [searchWeb, searchScholar, searchPatents],
  prompt: `Given the following problem:\n\n{{problem}}\n\nGenerate a list of potential solutions for this problem. Use the available tools to search for existing solutions, academic research, and patents related to the problem. Incorporate any relevant information from the search results into the proposed solutions.`,
});

const analyzeSolutionPrompt = ai.definePrompt({
  name: 'analyzeSolutionPrompt',
  input: {schema: AnalyzeSolutionInputSchema},
  output: {schema: AnalyzeSolutionOutputSchema},
  tools: [searchWeb, searchScholar, searchPatents],
  prompt: `Given the following proposed solution:\n\n{{solution}}\n\nAnalyze this solution and identify its key benefits, potential risks, tradeoffs, and any additional problems that it might introduce.  Use the available tools to search for information that could inform the analysis, such as market trends, academic research, or existing patents that are related to the proposed solution.  Incorporate any relevant information from the search results into the analysis.`,
});

// Define flows
const generateProblemsFlow = ai.defineFlow(
  {
    name: 'generateProblemsFlow',
    inputSchema: GenerateProblemsInputSchema,
    outputSchema: GenerateProblemsOutputSchema,
  },
  async input => {
    const {output} = await generateProblemsPrompt(input);
    return output!;
  }
);

const generateSolutionsFlow = ai.defineFlow(
  {
    name: 'generateSolutionsFlow',
    inputSchema: GenerateSolutionsInputSchema,
    outputSchema: GenerateSolutionsOutputSchema,
  },
  async input => {
    const {output} = await generateSolutionsPrompt(input);
    return output!;
  }
);

const analyzeSolutionFlow = ai.defineFlow(
  {
    name: 'analyzeSolutionFlow',
    inputSchema: AnalyzeSolutionInputSchema,
    outputSchema: AnalyzeSolutionOutputSchema,
  },
  async input => {
    const {output} = await analyzeSolutionPrompt(input);
    return output!;
  }
);

// Exported functions
export async function generateProblems(input: GenerateProblemsInput): Promise<GenerateProblemsOutput> {
  return generateProblemsFlow(input);
}

export async function generateSolutions(input: GenerateSolutionsInput): Promise<GenerateSolutionsOutput> {
  return generateSolutionsFlow(input);
}

export async function analyzeSolution(input: AnalyzeSolutionInput): Promise<AnalyzeSolutionOutput> {
  return analyzeSolutionFlow(input);
}
