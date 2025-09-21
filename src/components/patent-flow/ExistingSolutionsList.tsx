import { FileText, FlaskConical, Rocket, Search, Wand2, Lightbulb } from 'lucide-react';
import type { ExistingSolution } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { LoadingSpinner } from '../icons';
import { Separator } from '../ui/separator';

interface ExistingSolutionsListProps {
  solutions: ExistingSolution[];
  isLoading: boolean;
  onProceed: () => void;
  onSelectSolution: (solution: ExistingSolution) => void;
  isProcessingNextStep: boolean;
  onRefineIdea: () => void;
  isRefining: boolean;
}

const iconMap = {
    product: Rocket,
    research: FlaskConical,
    patent: FileText,
    concept: Search,
}

export function ExistingSolutionsList({ solutions, isLoading, onProceed, onSelectSolution, isProcessingNextStep, onRefineIdea, isRefining }: ExistingSolutionsListProps) {
  if (isLoading) {
    return <ExistingSolutionsListSkeleton />;
  }

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Search className="w-6 h-6 text-accent" />
          <span>Existing Solutions & Concepts</span>
        </CardTitle>
        <CardDescription>
            {solutions.length > 0 ? "Here's how this idea is currently being achieved. Use this to refine your idea, then find problems to solve." : "No direct existing solutions were found. This could be a novel area! Proceed to identify the core problems."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {solutions.length > 0 ? (
            <div className="space-y-3">
            {solutions.map((solution, index) => {
                const Icon = iconMap[solution.type] || Search;
                return (
                    <div
                        key={index}
                        onClick={() => onSelectSolution(solution)}
                        className={cn(
                            'p-4 rounded-lg border cursor-pointer transition-all duration-300 stagger-in bg-background/50 hover:border-accent hover:shadow-lg hover:shadow-accent/10',
                        )}
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="flex items-start gap-3">
                            <Icon className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                            <div>
                                <p className="font-medium capitalize">{solution.title} <span className="text-xs text-muted-foreground">({solution.type})</span></p>
                                <p className="text-sm text-muted-foreground line-clamp-2">{solution.description}</p>
                            </div>
                        </div>
                    </div>
                )
            })}
            </div>
        ) : (
            <div className="text-center py-8 text-muted-foreground">
                <Search className="mx-auto h-12 w-12 mb-4" />
                <p className="font-semibold">Highly Novel Area</p>
                <p className="text-sm">The AI couldn't find any direct existing implementations. <br/>This increases the importance of identifying and solving core problems.</p>
            </div>
        )}
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-4">
        {solutions.length > 0 && (
            <>
                <Button onClick={onRefineIdea} disabled={isRefining} variant="outline" size="lg">
                    {isRefining ? <><LoadingSpinner className="mr-2" /> Refining...</> : <><Wand2 className="mr-2" /> Refine My Idea</>}
                </Button>
                <div className="flex items-center gap-2">
                    <Separator className="flex-1" />
                    <span className="text-xs text-muted-foreground">THEN</span>
                    <Separator className="flex-1" />
                </div>
            </>
        )}
        <Button onClick={onProceed} disabled={isProcessingNextStep} size="lg" className="w-full">
          {isProcessingNextStep ? <><LoadingSpinner className="mr-2" /> Working...</> : <><Lightbulb className="mr-2" /> Find Problems to Solve</>}
        </Button>
      </CardFooter>
    </Card>
  );
}

function ExistingSolutionsListSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Search className="w-6 h-6 text-accent" />
          <span>Finding Existing Solutions...</span>
        </CardTitle>
         <Skeleton className="h-4 w-3/4" />
      </CardHeader>
      <CardContent className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-20 w-full" />
        ))}
      </CardContent>
       <CardFooter>
        <Skeleton className="h-12 w-full" />
      </CardFooter>
    </Card>
  );
}
