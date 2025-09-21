'use client';

import { useState } from 'react';
import type { AppState, Problem, Solution } from '@/lib/types';
import { getInitialProblemsAction, getSolutionsAction, getAnalysisAction } from './actions';
import { Header } from '@/components/patent-flow/Header';
import { Breadcrumbs } from '@/components/patent-flow/Breadcrumbs';
import { IdeaInput } from '@/components/patent-flow/IdeaInput';
import { ProblemList } from '@/components/patent-flow/ProblemList';
import { SolutionList } from '@/components/patent-flow/SolutionList';
import { AnalysisView } from '@/components/patent-flow/AnalysisView';
import { Visualization } from '@/components/patent-flow/Visualization';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const initialState: AppState = {
  idea: '',
  refinedIdea: '',
  problems: [],
  selectedProblemId: null,
  selectedSolutionId: null,
  isLoading: {
    problems: false,
    solutions: false,
    analysis: false,
    refinement: false,
  },
};

export default function PatentIdeaFlowPage() {
  const [state, setState] = useState<AppState>(initialState);
  const { toast } = useToast();

  const handleIdeaChange = (newIdea: string) => {
    setState((prevState) => ({ ...prevState, idea: newIdea, refinedIdea: newIdea }));
  };

  const handleStartRefinement = async () => {
    if (!state.idea.trim()) {
      toast({ title: "Idea is empty", description: "Please enter your patent idea.", variant: 'destructive' });
      return;
    }
    setState((s) => ({ ...s, isLoading: { ...s.isLoading, problems: true } }));
    try {
      const result = await getInitialProblemsAction(state.idea);
      if (result.success) {
        setState((s) => ({
          ...s,
          problems: result.problems.map((p, i) => ({ id: `p-${i}`, description: p })),
        }));
      } else {
        toast({ title: "Error", description: result.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to generate problems.", variant: 'destructive' });
    } finally {
      setState((s) => ({ ...s, isLoading: { ...s.isLoading, problems: false } }));
    }
  };

  const handleSelectProblem = async (problemId: string) => {
    if (state.selectedProblemId === problemId) return;

    setState((s) => ({ ...s, selectedProblemId: problemId, selectedSolutionId: null, isLoading: { ...s.isLoading, solutions: true } }));
    
    const problem = state.problems.find(p => p.id === problemId);
    if (!problem) return;
    
    // Use cached solutions if available
    if (problem.solutions) {
      setState((s) => ({ ...s, isLoading: { ...s.isLoading, solutions: false } }));
      return;
    }

    try {
      const result = await getSolutionsAction(problem.description, state.refinedIdea);
      if (result.success) {
        setState((s) => ({
          ...s,
          problems: s.problems.map(p => p.id === problemId ? { ...p, solutions: result.solutions.map((sol, i) => ({ id: `${problemId}-s-${i}`, description: sol })) } : p)
        }));
      } else {
        toast({ title: "Error", description: result.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to generate solutions.", variant: 'destructive' });
    } finally {
      setState((s) => ({ ...s, isLoading: { ...s.isLoading, solutions: false } }));
    }
  };
  
  const handleSelectSolution = async (solutionId: string) => {
    if(state.selectedSolutionId === solutionId) return;

    setState(s => ({...s, selectedSolutionId: solutionId, isLoading: {...s.isLoading, analysis: true}}));

    const problem = state.problems.find(p => p.id === state.selectedProblemId);
    const solution = problem?.solutions?.find(s => s.id === solutionId);

    if(!problem || !solution) return;
    
    // Use cached analysis if available
    if (solution.analysis) {
      setState((s) => ({ ...s, isLoading: { ...s.isLoading, analysis: false } }));
      return;
    }
    
    try {
        const result = await getAnalysisAction(solution.description, problem.description, state.refinedIdea);
        if (result.success) {
            setState(s => ({
                ...s,
                problems: s.problems.map(p => p.id === state.selectedProblemId ? {
                    ...p,
                    solutions: p.solutions?.map(sol => sol.id === solutionId ? {...sol, analysis: result.analysis} : sol)
                } : p)
            }));
        } else {
          toast({ title: "Error", description: result.error, variant: 'destructive' });
        }
    } catch (error) {
        toast({ title: "Error", description: "Failed to get analysis.", variant: 'destructive' });
    } finally {
        setState(s => ({...s, isLoading: {...s.isLoading, analysis: false}}));
    }
  };

  const handleApplyChanges = () => {
    setState(s => ({...s, isLoading: {...s.isLoading, refinement: true}}));
    
    const problem = state.problems.find(p => p.id === state.selectedProblemId);
    const solution = problem?.solutions?.find(s => s.id === state.selectedSolutionId);

    if (!problem || !solution || !solution.analysis) {
        toast({ title: "Cannot Apply", description: "No solution or analysis selected.", variant: 'destructive' });
        setState(s => ({...s, isLoading: {...s.isLoading, refinement: false}}));
        return;
    }
    
    const newRefinedIdea = `${state.refinedIdea}\n\nProblem Solved: ${problem.description}\n\nApplied Solution: ${solution.description}\n\nBenefits:\n- ${solution.analysis.benefits.join('\n- ')}`;
    
    const newProblems: Problem[] = solution.analysis.additionalProblems.map((desc, i) => ({
      id: `p-${state.problems.length + i}`,
      description: desc,
    }));

    setState(s => ({
      ...s,
      refinedIdea: newRefinedIdea,
      problems: [...s.problems, ...newProblems],
      selectedProblemId: newProblems.length > 0 ? newProblems[0].id : null,
      selectedSolutionId: null,
      isLoading: {...s.isLoading, refinement: false}
    }));

    toast({ title: "Idea Refined!", description: "Changes have been applied. Ready for the next cycle." });

    setTimeout(() => {
        if (newProblems.length > 0) {
            handleSelectProblem(newProblems[0].id);
        }
    }, 100);
  }

  const selectedProblem = state.problems.find(p => p.id === state.selectedProblemId);
  const selectedSolution = selectedProblem?.solutions?.find(s => s.id === state.selectedSolutionId);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <Header />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 p-4 sm:p-6 md:p-8">
        <div className="lg:overflow-y-auto lg:h-[calc(100vh-120px)] space-y-6 pr-4">
          <Breadcrumbs
            problem={selectedProblem}
            solution={selectedSolution}
          />

          {state.problems.length === 0 ? (
            <IdeaInput
              idea={state.idea}
              onIdeaChange={handleIdeaChange}
              onStart={handleStartRefinement}
              isLoading={state.isLoading.problems}
            />
          ) : (
            <>
              <div className="space-y-4">
                  <h2 className="text-2xl font-headline font-semibold text-primary">Refinement Workflow</h2>
                  <p className="text-muted-foreground">Original Idea: {state.idea}</p>
              </div>

              <ProblemList
                problems={state.problems}
                selectedProblemId={state.selectedProblemId}
                onSelectProblem={handleSelectProblem}
                isLoading={state.isLoading.problems}
              />
            </>
          )}

          {selectedProblem && (
            <SolutionList
              solutions={selectedProblem.solutions || []}
              selectedSolutionId={state.selectedSolutionId}
              onSelectSolution={handleSelectSolution}
              isLoading={state.isLoading.solutions}
            />
          )}

          {selectedSolution && (
            <AnalysisView
              analysis={selectedSolution.analysis}
              isLoading={state.isLoading.analysis}
            />
          )}

          {selectedSolution?.analysis && (
            <div className="flex justify-end pt-4">
              <Button onClick={handleApplyChanges} disabled={state.isLoading.refinement} size="lg">
                {state.isLoading.refinement ? "Applying..." : "Apply & Continue"}
              </Button>
            </div>
          )}
        </div>

        <div className="relative h-[50vh] lg:h-full rounded-lg -mx-4 -my-4 sm:-mx-6 sm:-my-6 md:-mx-8 md:-my-8 lg:m-0">
          <Visualization ideaText={state.refinedIdea} />
        </div>
      </main>
    </div>
  );
}
