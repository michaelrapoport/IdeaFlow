'use server';

import { generateInitialProblems } from '@/ai/flows/generate-initial-problems';
import { generatePotentialSolutions } from '@/ai/flows/generate-potential-solutions';
import { analyzeSelectedSolution } from '@/ai/flows/analyze-selected-solution';
import { defineWord, explainWord } from '@/ai/flows/define-and-explain-word';
import { findExistingSolutions } from '@/ai/flows/find-existing-solutions';
import { refineIdea } from '@/ai/flows/refine-idea';
import { runAutonomousAgent } from '@/ai/flows/autonomous-agent';
import type { Analysis, ExistingSolution, RelatedWork, AutonomousAgentOutput, Problem } from '@/lib/types';

type ActionResult<T> = { success: true; data: T } | { success: false; error: string };

export async function runAutonomousAgentAction(ideaDescription: string): Promise<ActionResult<{ agentResult: AutonomousAgentOutput }>> {
  try {
    const output = await runAutonomousAgent({ ideaDescription });
    return { success: true, data: { agentResult: output } };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'The autonomous agent failed to complete the analysis.' };
  }
}

export async function refineIdeaAction(ideaDescription: string, existingSolutions: ExistingSolution[]): Promise<ActionResult<{ refinedIdea: string }>> {
  try {
    const output = await refineIdea({ ideaDescription, existingSolutions });
    return { success: true, data: { refinedIdea: output.refinedIdea } };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to refine the idea.' };
  }
}

export async function getExistingSolutionsAction(ideaDescription: string): Promise<ActionResult<{ existingSolutions: ExistingSolution[] }>> {
  try {
    const output = await findExistingSolutions({ ideaDescription });
    return { success: true, data: { existingSolutions: output.existingSolutions } };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to find existing solutions.' };
  }
}

export async function getInitialProblemsAction(ideaDescription: string): Promise<ActionResult<{ problems: string[] }>> {
  try {
    const output = await generateInitialProblems({ ideaDescription });
    return { success: true, data: { problems: output.problems } };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to generate initial problems.' };
  }
}

export async function getSolutionsAction(problemDescription: string, ideaDescription: string): Promise<ActionResult<{ solutions: string[]; relatedWork: RelatedWork[] }>> {
  try {
    const output = await generatePotentialSolutions({ problemDescription, ideaDescription });
    return { success: true, data: { solutions: output.solutions, relatedWork: output.relatedWork } };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to generate potential solutions.' };
  }
}

export async function getAnalysisAction(solution: string, problem: string, ideaDescription: string): Promise<ActionResult<{ analysis: Analysis }>> {
  try {
    const output = await analyzeSelectedSolution({ solution, problem, ideaDescription });
    return { success: true, data: { analysis: output } };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to generate solution analysis.' };
  }
}

export async function defineWordAction(word: string, context: string): Promise<ActionResult<{ result: string }>> {
  try {
    const output = await defineWord({ word, context });
    return { success: true, data: { result: output.result } };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to define word.' };
  }
}

export async function explainWordAction(word: string, context: string): Promise<ActionResult<{ result: string }>> {
  try {
    const output = await explainWord({ word, context });
    return { success: true, data: { result: output.result } };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to explain word.' };
  }
}
