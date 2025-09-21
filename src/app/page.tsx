'use client';

import { useState } from 'react';
import type { AppState, Problem, Solution, ContextMenuData, OverlayData, RelatedWork, ExistingSolution, AutonomousAgentResult } from '@/lib/types';
import { getInitialProblemsAction, getSolutionsAction, getAnalysisAction, defineWordAction, explainWordAction, getExistingSolutionsAction, refineIdeaAction, runAutonomousAgentAction } from './actions';
import { Header } from '@/components/patent-flow/Header';
import { Breadcrumbs } from '@/components/patent-flow/Breadcrumbs';
import { IdeaInput } from '@/components/patent-flow/IdeaInput';
import { ProblemList } from '@/components/patent-flow/ProblemList';
import { SolutionList } from '@/components/patent-flow/SolutionList';
import { AnalysisView } from '@/components/patent-flow/AnalysisView';
import { Visualization } from '@/components/patent-flow/Visualization';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { ContextMenu } from '@/components/patent-flow/ContextMenu';
import { Overlay } from '@/components/patent-flow/Overlay';
import { LoadingSpinner } from '@/components/icons';
import { ArrowLeft, Undo } from 'lucide-react';
import { RelatedWorkList } from '@/components/patent-flow/RelatedWorkList';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ExistingSolutionsList } from '@/components/patent-flow/ExistingSolutionsList';
import { AgentAnalysisView } from '@/components/patent-flow/AgentAnalysisView';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const initialState: AppState = {
  idea: '',
  refinedIdea: '',
  problems: [],
  existingSolutions: [],
  selectedProblemId: null,
  selectedSolutionId: null,
  isLoading: {
    problems: false,
    solutions: false,
    analysis: false,
    refinement: false,
    existingSolutions: false,
    agent: false,
  },
  contextMenu: null,
  overlay: null,
  history: [],
  view: 'idea',
  agentResult: null,
  mode: 'manual',
};

export default function PatentIdeaFlowPage() {
  const [state, setState] = useState<AppState>(initialState);
  const { toast } = useToast();

  const handleIdeaChange = (newIdea: string) => {
    setState((prevState) => ({ ...prevState, idea: newIdea, refinedIdea: newIdea }));
  };

  const saveToHistory = (currentState: AppState) => {
    setState(s => ({...s, history: [...s.history, currentState]}));
  };

  const handleUndo = () => {
    if (state.history.length > 0) {
      const prevState = state.history[state.history.length - 1];
      setState({
        ...prevState,
        history: state.history.slice(0, -1),
      });
      toast({ title: 'Undo Successful', description: 'Reverted to the previous state.' });
    } else {
      toast({ title: 'Cannot Undo', description: 'No history to revert to.', variant: 'destructive' });
    }
  }

  const handleStartManualAnalysis = async () => {
    if (!state.idea.trim()) {
      toast({ title: "Idea is empty", description: "Please enter your patent idea.", variant: 'destructive' });
      return;
    }
    saveToHistory(state);
    setState((s) => ({ ...s, isLoading: { ...s.isLoading, existingSolutions: true } }));
    try {
      const result = await getExistingSolutionsAction(state.idea);
      if (result.success) {
        setState((s) => ({
          ...s,
          existingSolutions: result.data.existingSolutions,
          view: 'existing-solutions',
        }));
      } else {
        toast({ title: "Error", description: result.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to find existing solutions.", variant: 'destructive' });
    } finally {
      setState((s) => ({ ...s, isLoading: { ...s.isLoading, existingSolutions: false } }));
    }
  };

  const handleRunAgent = async () => {
    if (!state.idea.trim()) {
      toast({ title: "Idea is empty", description: "Please enter your patent idea.", variant: 'destructive' });
      return;
    }
    saveToHistory(state);
    setState(s => ({ ...s, isLoading: { ...s.isLoading, agent: true } }));
    try {
      const result = await runAutonomousAgentAction(state.idea);
      if (result.success) {
        setState(s => ({
          ...s,
          agentResult: result.data.agentResult,
          refinedIdea: result.data.agentResult.refinedIdea,
          view: 'agent-result',
        }));
      } else {
        toast({ title: "Error", description: result.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: "Error", description: "Agent analysis failed.", variant: 'destructive' });
    } finally {
      setState(s => ({ ...s, isLoading: { ...s.isLoading, agent: false } }));
    }
  };

  const handleRefineIdea = async () => {
    saveToHistory(state);
    setState(s => ({...s, isLoading: {...s.isLoading, refinement: true}}));
    try {
      const result = await refineIdeaAction(state.idea, state.existingSolutions);
      if (result.success) {
        setState(s => ({
          ...s,
          refinedIdea: result.data.refinedIdea
        }));
        toast({ title: "Idea Refined", description: "Your idea has been refined based on existing solutions." });
      } else {
        toast({ title: "Error", description: result.error, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to refine idea.", variant: 'destructive' });
    } finally {
      setState(s => ({...s, isLoading: {...s.isLoading, refinement: false}}));
    }
  };
  
  const handleProceedToProblems = async () => {
    saveToHistory(state);
    setState((s) => ({ ...s, isLoading: { ...s.isLoading, problems: true } }));
    try {
      const result = await getInitialProblemsAction(state.refinedIdea);
      if (result.success) {
        setState((s) => ({
          ...s,
          problems: result.data.problems.map((p, i) => ({ id: `p-${i}`, description: p })),
          view: 'problems',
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
    if (state.selectedProblemId === problemId) {
        setState((s) => ({ ...s, view: 'solutions' }));
        return;
    }
    
    saveToHistory(state);
    setState((s) => ({ ...s, selectedProblemId: problemId, selectedSolutionId: null, isLoading: { ...s.isLoading, solutions: true }, view: 'solutions' }));
    
    const problem = state.problems.find(p => p.id === problemId);
    if (!problem) return;
    
    if (problem.solutions) {
      setState((s) => ({ ...s, isLoading: { ...s.isLoading, solutions: false } }));
      return;
    }

    try {
      const result = await getSolutionsAction(problem.description, state.refinedIdea);
      if (result.success) {
        setState((s) => ({
          ...s,
          problems: s.problems.map(p => p.id === problemId ? { 
            ...p, 
            solutions: result.data.solutions.map((sol, i) => ({ id: `${problemId}-s-${i}`, description: sol })),
            relatedWork: result.data.relatedWork,
          } : p)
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

    saveToHistory(state);
    setState(s => ({...s, selectedSolutionId: solutionId, isLoading: {...s.isLoading, analysis: true}}));

    const problem = state.problems.find(p => p.id === state.selectedProblemId);
    const solution = problem?.solutions?.find(s => s.id === solutionId);

    if(!problem || !solution) return;
    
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
                    solutions: p.solutions?.map(sol => sol.id === solutionId ? {...sol, analysis: result.data.analysis} : sol)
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
    saveToHistory(state);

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
      selectedProblemId: null,
      selectedSolutionId: null,
      isLoading: {...s.isLoading, refinement: false},
      view: 'problems',
    }));

    toast({ title: "Idea Refined!", description: "Changes have been applied. Ready for the next cycle." });
  }

  const handleContextMenu = (e: React.MouseEvent, contextText: string) => {
    e.preventDefault();
    const selection = window.getSelection();
    const word = selection?.toString().trim();
    if (word) {
      setState(s => ({ ...s, contextMenu: { x: e.clientX, y: e.clientY, word, contextText } }));
    }
  };

  const closeContextMenu = () => {
    setState(s => ({ ...s, contextMenu: null }));
  };

  const closeOverlay = () => {
    setState(s => ({ ...s, overlay: null }));
  };

  const onDefine = async (data: ContextMenuData) => {
    closeContextMenu();
    setState(s => ({ ...s, overlay: { title: `Defining "${data.word}"`, content: <LoadingSpinner className="mx-auto" /> } }));
    const result = await defineWordAction(data.word, data.contextText);
    if (result.success) {
      setState(s => ({ ...s, overlay: { title: `Definition of "${data.word}"`, content: result.data.result } }));
    } else {
      setState(s => ({ ...s, overlay: { title: 'Error', content: result.error } }));
    }
  };

  const onExplain = async (data: ContextMenuData) => {
    closeContextMenu();
    setState(s => ({ ...s, overlay: { title: `Explaining "${data.word}"`, content: <LoadingSpinner className="mx-auto" /> } }));
    const result = await explainWordAction(data.word, data.contextText);
    if (result.success) {
      setState(s => ({ ...s, overlay: { title: `Explanation of "${data.word}"`, content: result.data.result } }));
    } else {
      setState(s => ({ ...s, overlay: { title: 'Error', content: result.error } }));
    }
  };

  const onSelectRelatedWork = (work: RelatedWork) => {
    setState(s => ({
      ...s,
      overlay: {
        title: work.title,
        content: (
          <div className="space-y-4">
            <p>{work.summary}</p>
            <a href={work.url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              Read more
            </a>
          </div>
        ),
      },
    }));
  };

  const onSelectExistingSolution = (solution: ExistingSolution) => {
    setState(s => ({
      ...s,
      overlay: {
        title: solution.title,
        content: (
          <div className="space-y-4">
            <p className="text-sm font-medium text-muted-foreground">{solution.type}</p>
            <p>{solution.description}</p>
          </div>
        ),
      },
    }));
  };

  const goBack = () => {
    if (state.history.length > 0) {
      handleUndo();
    }
  }

  const selectedProblem = state.problems.find(p => p.id === state.selectedProblemId);
  const selectedSolution = selectedProblem?.solutions?.find(s => s.id === state.selectedSolutionId);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body" onClick={closeContextMenu}>
      <Header>
        <div className="flex items-center space-x-2">
            <Switch
                id="mode-switch"
                checked={state.mode === 'agent'}
                onCheckedChange={(checked) => setState(s => ({...initialState, idea: s.idea, refinedIdea: s.idea, mode: checked ? 'agent' : 'manual'}))}
            />
            <Label htmlFor="mode-switch">Agent Mode</Label>
        </div>
      </Header>
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 p-4 sm:p-6 md:p-8">
        <div className="lg:overflow-y-auto lg:h-[calc(100vh-120px)] space-y-6 pr-4">
          <div className="flex justify-between items-center">
            <Breadcrumbs
              problem={selectedProblem}
              solution={selectedSolution}
              view={state.view}
            />
            <div className="flex items-center gap-2">
              {state.history.length > 0 && (
                <Button variant="ghost" size="sm" onClick={handleUndo}>
                  <Undo className="mr-2 h-4 w-4" />
                  Undo
                </Button>
              )}
              {state.view !== 'idea' && (
                <Button variant="outline" size="sm" onClick={goBack}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
              )}
            </div>
          </div>
          
          {state.view === 'idea' && (
            <IdeaInput
              idea={state.idea}
              onIdeaChange={handleIdeaChange}
              onStart={state.mode === 'agent' ? handleRunAgent : handleStartManualAnalysis}
              isLoading={state.mode === 'agent' ? state.isLoading.agent : state.isLoading.existingSolutions}
              mode={state.mode}
            />
          )}

          {state.view === 'existing-solutions' && (
            <ExistingSolutionsList
              solutions={state.existingSolutions}
              isLoading={state.isLoading.existingSolutions}
              onProceed={handleProceedToProblems}
              onSelectSolution={onSelectExistingSolution}
              isProcessingNextStep={state.isLoading.problems}
              onRefineIdea={handleRefineIdea}
              isRefining={state.isLoading.refinement}
            />
          )}

          {state.view === 'agent-result' && (
            <AgentAnalysisView result={state.agentResult} isLoading={state.isLoading.agent} />
          )}

          {state.view === 'problems' && (
             <div className="space-y-4">
                <p className="text-muted-foreground" onContextMenu={(e) => handleContextMenu(e, state.refinedIdea)}>Original Idea: {state.idea}</p>
                <ProblemList
                    problems={state.problems}
                    selectedProblemId={state.selectedProblemId}
                    onSelectProblem={handleSelectProblem}
                    isLoading={state.isLoading.problems}
                    onContextMenu={handleContextMenu}
                />
            </div>
          )}

          {state.view === 'solutions' && selectedProblem && (
            <>
              <SolutionList
                solutions={selectedProblem.solutions || []}
                selectedSolutionId={state.selectedSolutionId}
                onSelectSolution={handleSelectSolution}
                isLoading={state.isLoading.solutions}
                onContextMenu={handleContextMenu}
              />

              {selectedSolution && (
                <AnalysisView
                  analysis={selectedSolution.analysis}
                  isLoading={state.isLoading.analysis}
                  onContextMenu={handleContextMenu}
                />
              )}

              {selectedSolution?.analysis && (
                <div className="flex justify-end pt-4">
                  <Button onClick={handleApplyChanges} disabled={state.isLoading.refinement} size="lg">
                    {state.isLoading.refinement ? "Applying..." : "Apply & Continue"}
                  </Button>
                </div>
              )}
            </>
          )}

        </div>

        <div className="relative h-[50vh] lg:h-full rounded-lg -mx-4 -my-4 sm:-mx-6 sm:-my-6 md:-mx-8 md:-my-8 lg:m-0">
          <Visualization />
          <div className="absolute inset-x-4 top-4 bottom-4 lg:inset-x-8 lg:top-8 lg:bottom-8 z-20 pointer-events-auto flex flex-col gap-4">
              {state.refinedIdea && state.idea !== state.refinedIdea && (
                <div className="relative p-6 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 text-white/90 shadow-2xl flex-shrink-0">
                    <ScrollArea className="h-full max-h-[30vh]">
                        <h3 className="text-lg font-headline text-primary-foreground/80 mb-4">Refined Idea</h3>
                        <pre className="whitespace-pre-wrap text-sm font-body ">{state.refinedIdea}</pre>
                    </ScrollArea>
                </div>
              )}
              <div className="flex-grow min-h-0">
                <RelatedWorkList relatedWork={selectedProblem?.relatedWork} onSelectWork={onSelectRelatedWork} />
              </div>
          </div>
        </div>
      </main>
      {state.contextMenu && <ContextMenu {...state.contextMenu} onDefine={onDefine} onExplain={onExplain} />}
      {state.overlay && <Overlay {...state.overlay} onClose={closeOverlay} />}
    </div>
  );
}

    