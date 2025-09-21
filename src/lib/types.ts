export interface Analysis {
  benefits: string[];
  risks: string[];
  tradeoffs: string[];
  additionalProblems: string[];
}

export interface Solution {
  id: string;
  description: string;
  analysis?: Analysis | null;
}

export interface Problem {
  id: string;
  description: string;
  solutions?: Solution[];
}

export interface AppState {
  idea: string;
  refinedIdea: string;
  problems: Problem[];
  selectedProblemId: string | null;
  selectedSolutionId: string | null;
  isLoading: {
    problems: boolean;
    solutions: boolean;
    analysis: boolean;
    refinement: boolean;
  };
}
