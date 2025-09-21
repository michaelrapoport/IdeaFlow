import { Wand2 } from 'lucide-react';
import type { Solution } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

interface SolutionListProps {
  solutions: Solution[];
  selectedSolutionId: string | null;
  onSelectSolution: (solutionId: string) => void;
  isLoading: boolean;
  onContextMenu: (e: React.MouseEvent, contextText: string) => void;
}

export function SolutionList({ solutions, selectedSolutionId, onSelectSolution, isLoading, onContextMenu }: SolutionListProps) {
  if (isLoading) {
    return <SolutionListSkeleton />;
  }
  
  if (solutions.length === 0) {
    return null;
  }

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Wand2 className="w-6 h-6 text-accent" />
          <span>Potential Solutions</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {solutions.map((solution, index) => (
            <TooltipProvider key={solution.id} delayDuration={300}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div
                    onClick={() => onSelectSolution(solution.id)}
                    onContextMenu={(e) => onContextMenu(e, solution.description)}
                    className={cn(
                      'p-4 rounded-lg border cursor-pointer transition-all duration-300 stagger-in bg-background/50 hover:border-accent hover:shadow-lg hover:shadow-accent/10',
                      selectedSolutionId === solution.id ? 'border-accent glow-shadow' : 'border-border'
                    )}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <p className="font-medium line-clamp-2">{solution.description}</p>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="top" align="start">
                  <p className="max-w-md">{solution.description}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function SolutionListSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Wand2 className="w-6 h-6 text-accent" />
          <span>Potential Solutions</span>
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

    