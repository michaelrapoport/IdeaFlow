'use server';

/**
 * @fileOverview An autonomous agent flow that performs a full cycle of patent idea refinement.
 *
 * - runAutonomousAgent - A function that runs the agent.
 * - AutonomousAgentInput - The input type for the agent.
 * - AutonomousAgentOutput - The return type for the agent.
 */

import { ai } from '@/ai/genkit';
import { searchWeb, searchScholar, searchPatents } from './leverage-knowledge-tool-access';
import type { AutonomousAgentInput, AutonomousAgentOutput } from '@/lib/types';
import { AutonomousAgentInputSchema, AutonomousAgentOutputSchema } from '@/lib/types';


export async function runAutonomousAgent(
  input: AutonomousAgentInput
): Promise<AutonomousAgentOutput> {
  return autonomousAgentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'autonomousAgentPrompt',
  input: { schema: AutonomousAgentInputSchema },
  output: { schema: AutonomousAgentOutputSchema },
  tools: [searchWeb, searchScholar, searchPatents],
  prompt: `You are an autonomous agent tasked with refining a patent idea.
  Your goal is to perform one full cycle of analysis and refinement, leveraging your tools extensively.

  Initial Idea: {{{ideaDescription}}}

  Follow these steps and document your thought process. For each step, you MUST use your tools to gather information and ground your analysis in real-world data.
  1.  **Analyze Existing Solutions**: Use your tools (searchWeb, searchScholar, searchPatents) to find how this idea is currently being achieved. Search for existing products, research, and patents. Summarize your findings and what you learned from the search results.
  2.  **Identify Key Problem**: Based on the initial idea and your research into existing solutions, identify the most critical problem to solve to make this idea more novel or viable. Explain your reasoning.
  3.  **Generate and Select Solution**: Brainstorm potential solutions for that key problem. Select the most promising one and justify your selection.
  4.  **Analyze Solution**: Analyze the selected solution for its benefits, risks, and tradeoffs. Use your tools again to look for competing solutions or research that validates or invalidates your chosen approach.
  5.  **Refine Idea**: Synthesize all this information to create a refined version of the initial idea. Clearly state the novelty and improvement over the initial concept.
  6.  **Summarize**: Provide a final, concise summary of the identified problem, the proposed solution, and its primary benefits and risks.

  Provide the output in the specified JSON format. Your thought process summaries should be detailed.
  `,
});

const autonomousAgentFlow = ai.defineFlow(
  {
    name: 'autonomousAgentFlow',
    inputSchema: AutonomousAgentInputSchema,
    outputSchema: AutonomousAgentOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
