export interface Analysis {
  benefits: string[];
  risks: string[];
  tradeoffs: string[];
  additionalProblems: string[];
}

export interface RelatedWork {
  title: string;
  url: string;
  summary: string;
  type: 'patent' | 'publication';
}

export interface Solution {
  id:string;
  description: string;
  analysis?: Analysis | null;
}

export interface Problem {
  id: string;
  description: string;
  solutions?: Solution[];
  relatedWork?: RelatedWork[];
}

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

export type View = 'idea' | 'problems' | 'solutions';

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
  contextMenu: ContextMenuData | null;
  overlay: OverlayData | null;
  history: AppState[];
  view: View;
}
