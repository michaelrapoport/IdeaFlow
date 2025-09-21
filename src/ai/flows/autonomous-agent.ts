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
  Your goal is to perform one full cycle of analysis and refinement.

  Initial Idea: {{{ideaDescription}}}

  Follow these steps and document your thought process:
  1.  **Analyze Existing Solutions**: Use your tools to find how this idea is currently being achieved. Summarize your findings.
  2.  **Identify Key Problem**: Based on the initial idea and existing solutions, identify the most critical problem to solve to make this idea more novel or viable.
  3.  **Generate and Select Solution**: Brainstorm potential solutions for that problem and select the most promising one.
  4.  **Analyze Solution**: Analyze the selected solution for its benefits, risks, and tradeoffs.
  5.  **Refine Idea**: Synthesize all this information to create a refined version of the initial idea.
  6.  **Summarize**: Provide a final summary of the problem, solution, benefits, and risks.

  Provide the output in the specified JSON format.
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
