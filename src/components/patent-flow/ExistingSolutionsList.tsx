import { FileText, FlaskConical, Rocket, Search } from 'lucide-react';
import type { ExistingSolution } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { LoadingSpinner } from '../icons';

interface ExistingSolutionsListProps {
  solutions: ExistingSolution[];
  isLoading: boolean;
  onProceed: () => void;
  onSelectSolution: (solution: ExistingSolution) => void;
  isProcessingNextStep: boolean;
}

const iconMap = {
    product: Rocket,
    research: FlaskConical,
    patent: FileText,
    concept: Search,
}

export function ExistingSolutionsList({ solutions, isLoading, onProceed, onSelectSolution, isProcessingNextStep }: ExistingSolutionsListProps) {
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
            {solutions.length > 0 ? "Here's how this idea is currently being achieved or approached." : "No direct existing solutions were found. This could be a novel area!"}
        </CardDescription>
      </CardHeader>
      <CardContent>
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
      </CardContent>
      <CardFooter>
        <Button onClick={onProceed} disabled={isProcessingNextStep} size="lg" className="w-full">
          {isProcessingNextStep ? <><LoadingSpinner className="mr-2" /> Working...</> : "Use these to find a better solution"}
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
