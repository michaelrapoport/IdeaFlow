import { Lightbulb } from 'lucide-react';
import type { Problem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

interface ProblemListProps {
  problems: Problem[];
  selectedProblemId: string | null;
  onSelectProblem: (problemId: string) => void;
  isLoading: boolean;
  onContextMenu: (e: React.MouseEvent, contextText: string) => void;
}

export function ProblemList({ problems, selectedProblemId, onSelectProblem, isLoading, onContextMenu }: ProblemListProps) {
  if (isLoading) {
    return <ProblemListSkeleton />;
  }

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Lightbulb className="w-6 h-6 text-accent" />
          <span>Problems to Solve</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {problems.map((problem, index) => (
            <TooltipProvider key={problem.id} delayDuration={300}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div
                    onClick={() => onSelectProblem(problem.id)}
                    onContextMenu={(e) => onContextMenu(e, problem.description)}
                    className={cn(
                      'p-4 rounded-lg border cursor-pointer transition-all duration-300 stagger-in bg-background/50 hover:border-accent hover:shadow-lg hover:shadow-accent/10',
                      selectedProblemId === problem.id ? 'border-accent glow-shadow' : 'border-border'
                    )}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <p className="font-medium line-clamp-2">{problem.description}</p>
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
          <span>Problems to Solve</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </CardContent>
    </Card>
  );
}

    