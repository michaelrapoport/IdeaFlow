import { Lightbulb, PlusCircle } from 'lucide-react';
import type { Problem } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { Textarea } from '../ui/textarea';
import { useState } from 'react';
import { Button } from '../ui/button';

interface ProblemListProps {
  problems: Problem[];
  selectedProblemId: string | null;
  onSelectProblem: (problemId: string) => void;
  isLoading: boolean;
  onContextMenu: (e: React.MouseEvent, contextText: string) => void;
  onUpdateProblem: (problemId: string, newDescription: string) => void;
  onAddProblem: () => void;
}

export function ProblemList({ problems, selectedProblemId, onSelectProblem, isLoading, onContextMenu, onUpdateProblem, onAddProblem }: ProblemListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  if (isLoading) {
    return <ProblemListSkeleton />;
  }

  const handleDoubleClick = (problem: Problem) => {
    setEditingId(problem.id);
    setEditText(problem.description);
  };

  const handleBlur = (problemId: string) => {
    onUpdateProblem(problemId, editText);
    setEditingId(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent, problemId: string) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleBlur(problemId);
    }
  };

  return (
    <Card className="bg-card/50">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1.5">
          <CardTitle className="flex items-center gap-2 font-headline">
            <Lightbulb className="w-6 h-6 text-accent" />
            <span>Problems to Solve</span>
          </CardTitle>
          <CardDescription>Select a problem to generate solutions, or add your own.</CardDescription>
        </div>
        <Button variant="outline" size="sm" onClick={onAddProblem}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Problem
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {problems.map((problem, index) => (
            <TooltipProvider key={problem.id} delayDuration={300}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div
                    onClick={() => editingId !== problem.id && onSelectProblem(problem.id)}
                    onDoubleClick={() => handleDoubleClick(problem)}
                    onContextMenu={(e) => onContextMenu(e, problem.description)}
                    className={cn(
                      'p-4 rounded-lg border cursor-pointer transition-all duration-300 stagger-in bg-background/50 hover:border-accent hover:shadow-lg hover:shadow-accent/10',
                      selectedProblemId === problem.id ? 'border-accent glow-shadow' : 'border-border'
                    )}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {editingId === problem.id ? (
                      <Textarea
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onBlur={() => handleBlur(problem.id)}
                        onKeyDown={(e) => handleKeyDown(e, problem.id)}
                        autoFocus
                        className="h-auto"
                      />
                    ) : (
                      <p className="font-medium line-clamp-2">{problem.description}</p>
                    )}
                  </div>
                </TooltipTrigger>
                <TooltipContent side="top" align="start">
                  <p className="max-w-md">{problem.description}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ProblemListSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Lightbulb className="w-6 h-6 text-accent" />
          <span>Generating Problems...</span>
        </CardTitle>
        <CardDescription>The AI is identifying potential challenges and opportunities.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </CardContent>
    </Card>
  );
}
