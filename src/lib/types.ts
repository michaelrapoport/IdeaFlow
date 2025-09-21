import { z } from 'genkit';
import type { Problem, Solution, View } from '@/lib/types';
export interface Analysis {
  benefits: string[];
  risks: string[];
  tradeoffs: string[];
  additionalProblems: string[];
}

export const AnalysisSchema = z.object({
  benefits: z.array(z.string()).describe('The key benefits of the solution.'),
  risks: z.array(z.string()).describe('The potential risks associated with the solution.'),
  tradeoffs: z
    .array(z.string())
    .describe('The tradeoffs involved in implementing the solution.'),
  additionalProblems:
    z.array(z.string()).describe('The additional problems introduced by the solution.'),
});

export interface RelatedWork {
  title: string;
  url: string;
  summary: string;
  type: 'patent' | 'publication';
}

export const RelatedWorkSchema = z.object({
  title: z.string().describe('The title of the patent or publication.'),
  url: z.string().url().describe('The URL to the patent or publication.'),
  summary: z.string().describe('A brief summary of the patent or publication.'),
  type: z.enum(['patent', 'publication']).describe('The type of related work.'),
});

export interface ExistingSolution {
  title: string;
  description: string;
  type: 'product' | 'research' | 'patent' | 'concept';
}

export const ExistingSolutionSchema = z.object({
    title: z.string().describe('The name or title of the existing solution.'),
    description: z.string().describe('A brief description of how it works.'),
    type: z.enum(['product', 'research', 'patent', 'concept']).describe('The type of the existing solution.'),
});

export interface Solution {
  id:string;
  description: string;
  noveltyScore: number;
  analysis?: Analysis | null;
}

const SolutionSchema = z.object({
  description: z.string().describe('The description of the solution.'),
  noveltyScore: z.number().min(1).max(10).describe('A score from 1-10 indicating the novelty of the solution.'),
});


export interface Problem {
  id: string;
  description: string;
  impactScore: number;
  solutions?: Solution[];
  relatedWork?: RelatedWork[];
}

const ProblemSchema = z.object({
  description: z.string().describe('The description of the problem.'),
  impactScore: z.number().min(1).max(10).describe('A score from 1-10 indicating the impact of this problem.'),
});


export interface ContextMenuData {
  x: number;
  y: number;
  word: string;
  contextText: string;
}

export interface OverlayData {
  title: string;
  content: React.ReactNode;
}

export const RefineIdeaInputSchema = z.object({
  ideaDescription: z.string().describe('The initial patent idea to refine.'),
  existingSolutions: z.array(ExistingSolutionSchema).describe('A list of existing solutions or concepts related to the idea.'),
});
export type RefineIdeaInput = z.infer<typeof RefineIdeaInputSchema>;

export const RefineIdeaOutputSchema = z.object({
  refinedIdea: z.string().describe('The refined and improved patent idea.'),
});
export type RefineIdeaOutput = z.infer<typeof RefineIdeaOutputSchema>;

export const FindExistingSolutionsInputSchema = z.object({
  ideaDescription: z
    .string()
    .describe('The description of the initial patent idea.'),
});
export type FindExistingSolutionsInput = z.infer<
  typeof FindExistingSolutionsInputSchema
>;

export const FindExistingSolutionsOutputSchema = z.object({
  existingSolutions: z
    .array(ExistingSolutionSchema)
    .describe('A list of existing solutions or ways the idea is currently being achieved. If none, return an empty array.'),
});
export type FindExistingSolutionsOutput = z.infer<
  typeof FindExistingSolutionsOutputSchema
>;

export const GenerateInitialProblemsInputSchema = z.object({
  ideaDescription: z
    .string()
    .describe('The description of the initial patent idea.'),
});
export type GenerateInitialProblemsInput = z.infer<
  typeof GenerateInitialProblemsInputSchema
>;

export const GenerateInitialProblemsOutputSchema = z.object({
  problems: z
    .array(ProblemSchema)
    .describe('A list of potential problems associated with the patent idea, each with an impact score.'),
});
export type GenerateInitialProblemsOutput = z.infer<
  typeof GenerateInitialProblemsOutputSchema
>;

export const GeneratePotentialSolutionsInputSchema = z.object({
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

export const GeneratePotentialSolutionsOutputSchema = z.object({
  solutions: z
    .array(SolutionSchema)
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

export const AnalyzeSelectedSolutionInputSchema = z.object({
  ideaDescription: z.string().describe('The current idea description.'),
  problem: z.string().describe('The problem that the solution is intended to solve.'),
  solution: z.string().describe('The selected solution to analyze.'),
});
export type AnalyzeSelectedSolutionInput = z.infer<
  typeof AnalyzeSelectedSolutionInputSchema
>;

export const AnalyzeSelectedSolutionOutputSchema = AnalysisSchema;
export type AnalyzeSelectedSolutionOutput = z.infer<
  typeof AnalyzeSelectedSolutionOutputSchema
>;

export const WordInputSchema = z.object({
  word: z.string().describe('The word to define or explain.'),
  context: z.string().describe('The context in which the word is used.'),
});
export type WordInput = z.infer<typeof WordInputSchema>;

export const WordOutputSchema = z.object({
  result: z.string().describe('The definition or explanation of the word.'),
});
export type WordOutput = z.infer<typeof WordOutputSchema>;

export const GenerateProblemsInputSchema = z.object({
  ideaDescription: z.string().describe('The description of the initial patent idea.'),
});
export type GenerateProblemsInput = z.infer<typeof GenerateProblemsInputSchema>;

export const GenerateProblemsOutputSchema = z.object({
  problems: z.array(z.string()).describe('A list of problems related to the idea.'),
});
export type GenerateProblemsOutput = z.infer<typeof GenerateProblemsOutputSchema>;

export const GenerateSolutionsInputSchema = z.object({
  problem: z.string().describe('The problem to solve.'),
});
export type GenerateSolutionsInput = z.infer<typeof GenerateSolutionsInputSchema>;

export const GenerateSolutionsOutputSchema = z.object({
  solutions: z.array(z.string()).describe('A list of potential solutions for the problem.'),
});
export type GenerateSolutionsOutput = z.infer<typeof GenerateSolutionsOutputSchema>;

export const AnalyzeSolutionInputSchema = z.object({
  solution: z.string().describe('The solution to analyze.'),
});
export type AnalyzeSolutionInput = z.infer<typeof AnalyzeSolutionInputSchema>;

export const AnalyzeSolutionOutputSchema = z.object({
  benefits: z.array(z.string()).describe('A list of benefits of the solution.'),
  risks: z.array(z.string()).describe('A list of risks associated with the solution.'),
  tradeoffs: z.array(z.string()).describe('A list of tradeoffs of the solution.'),
  additionalProblems: z.array(z.string()).describe('A list of additional problems introduced by the solution.'),
});
export type AnalyzeSolutionOutput = z.infer<typeof AnalyzeSolutionOutputSchema>;


export const GeneratePatentSummaryInputSchema = z.object({
  refinedIdea: z.string().describe('The final refined idea after all cycles.'),
});
export type GeneratePatentSummaryInput = z.infer<typeof GeneratePatentSummaryInputSchema>;

export const PatentSummarySchema = z.object({
  title: z.string().describe('A suitable title for the patent application.'),
  abstract: z.string().describe('A concise abstract for the patent.'),
  background: z.string().describe('A description of the background of the invention, including the problem it solves.'),
  summaryOfInvention: z.string().describe('A summary of the invention, detailing the solution and its novelty.'),
});
export type PatentSummary = z.infer<typeof PatentSummarySchema>;


export type View = 'idea' | 'existing-solutions' | 'problems' | 'solutions' | 'analysis';

export interface AppState {
  idea: string;
  refinedIdea: string;
  problems: Problem[];
  existingSolutions: ExistingSolution[];
  selectedProblemId: string | null;
  selectedSolutionId: string | null;
  isLoading: {
    problems: boolean;
    solutions: boolean;
    analysis: boolean;
    refinement: boolean;
    existingSolutions: boolean;
    finalizing: boolean;
  };
  contextMenu: ContextMenuData | null;
  overlay: OverlayData | null;
  history: AppState[];
  view: View;
  cycleCount: number;
}
