'use server';

import { generateInitialProblems } from '@/ai/flows/generate-initial-problems';
import { generatePotentialSolutions } from '@/ai/flows/generate-potential-solutions';
import { analyzeSelectedSolution } from '@/ai/flows/analyze-selected-solution';
import { defineWord, explainWord } from '@/ai/flows/define-and-explain-word';
import { Analysis } from '@/lib/types';

type ActionResult<T> = { success: true; [key: string]: T } | { success: false; error: string };

export async function getInitialProblemsAction(ideaDescription: string): Promise<ActionResult<{ problems: string[] }>> {
  try {
    const output = await generateInitialProblems({ ideaDescription });
    return { success: true, problems: output.problems };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to generate initial problems.' };
  }
}

export async function getSolutionsAction(problemDescription: string, ideaDescription: string): Promise<ActionResult<{ solutions: string[] }>> {
  try {
    const output = await generatePotentialSolutions({ problemDescription, ideaDescription });
    return { success: true, solutions: output.solutions };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to generate potential solutions.' };
  }
}

export async function getAnalysisAction(solution: string, problem: string, ideaDescription: string): Promise<ActionResult<{ analysis: Analysis }>> {
  try {
    const output = await analyzeSelectedSolution({ solution, problem, ideaDescription });
    return { success: true, analysis: output };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to generate solution analysis.' };
  }
}

export async function defineWordAction(word: string, context: string): Promise<ActionResult<{ result: string }>> {
  try {
    const output = await defineWord({ word, context });
    return { success: true, result: output.result };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to define word.' };
  }
}

export async function explainWordAction(word: string, context: string): Promise<ActionResult<{ result: string }>> {
  try {
    const output = await explainWord({ word, context });
    return { success: true, result: output.result };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to explain word.' };
  }
}
