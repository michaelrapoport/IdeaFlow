import { Wand2 } from 'lucide-react';
import type { Solution } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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


const ScoreIndicator = ({ score }: { score: number }) => {
  const colorClasses = [
    // 1-2: Low
    'bg-gray-400', 'bg-gray-400',
    // 3-4: Low-Mid
    'bg-sky-400', 'bg-sky-400',
    // 5-6: Mid
    'bg-green-400', 'bg-green-400',
    // 7-8: Mid-High
    'bg-yellow-400', 'bg-yellow-400',
    // 9-10: High
    'bg-purple-400', 'bg-purple-400'
  ];
  const color = colorClasses[score - 1] || 'bg-gray-400';
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>
          <div className={cn("w-3 h-3 rounded-full flex-shrink-0", color)}></div>
        </TooltipTrigger>
        <TooltipContent>
          <p>Novelty Score: {score}/10</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
};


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
        <CardDescription>Select a solution to analyze its pros and cons.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {solutions.map((solution, index) => (
            <div
                key={solution.id}
                onClick={() => onSelectSolution(solution.id)}
                onContextMenu={(e) => onContextMenu(e, solution.description)}
                className={cn(
                    'p-4 rounded-lg border cursor-pointer transition-all duration-300 stagger-in bg-background/50 hover:border-accent hover:shadow-lg hover:shadow-accent/10',
                    selectedSolutionId === solution.id ? 'border-accent glow-shadow' : 'border-border'
                )}
                style={{ animationDelay: `${index * 100}ms` }}
                >
                <div className="flex items-start gap-3">
                  <ScoreIndicator score={solution.noveltyScore} />
                  <p className="font-medium flex-1">{solution.description}</p>
                </div>
            </div>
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
          <span>Generating Solutions...</span>
        </CardTitle>
        <CardDescription>The AI is brainstorming creative solutions.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </CardContent>
    </Card>
  );
}
