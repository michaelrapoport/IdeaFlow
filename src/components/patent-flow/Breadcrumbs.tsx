import type { Problem, Solution, View } from '@/lib/types';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbsProps {
  problem: Problem | undefined;
  solution: Solution | undefined;
  view: View;
}

export function Breadcrumbs({ problem, solution, view }: BreadcrumbsProps) {
  const breadcrumbItem = (text: string, isActive = false) => (
    <span className={cn('text-sm', isActive ? 'font-medium text-foreground' : 'text-muted-foreground')}>
      {text}
    </span>
  );

  const views: View[] = ['idea', 'existing-solutions', 'problems', 'solutions', 'analysis'];
  const currentViewIndex = views.indexOf(view);

  return (
    <nav className="flex items-center space-x-2 flex-wrap" aria-label="Breadcrumb">
      {breadcrumbItem('Idea', view === 'idea')}

      {(currentViewIndex >= 1) && (
        <>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            {breadcrumbItem('Existing Solutions', view === 'existing-solutions')}
        </>
      )}

      {(currentViewIndex >= 2) && (
          <>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            {breadcrumbItem(`Problems`, view === 'problems')}
          </>
      )}
      {(currentViewIndex >= 3) && problem && (
        <>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          {breadcrumbItem(`Solutions for "${problem.description.substring(0, 20)}..."`, view === 'solutions')}
        </>
      )}
      {(currentViewIndex >= 4) && solution && (
        <>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          {breadcrumbItem(`Analysis of "${solution.description.substring(0, 20)}..."`, view === 'analysis')}
        </>
      )}
    </nav>
  );
}
