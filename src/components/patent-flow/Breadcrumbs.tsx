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

  return (
    <nav className="flex items-center space-x-2" aria-label="Breadcrumb">
      {breadcrumbItem('Idea', view === 'idea')}

      {(view === 'existing-solutions' || view === 'problems' || view === 'solutions') && (
        <>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            {breadcrumbItem('Existing Solutions', view === 'existing-solutions')}
        </>
      )}

      {(view === 'problems' || view === 'solutions') && (
          <>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            {breadcrumbItem(`Problems`, view === 'problems')}
          </>
      )}
      {view === 'solutions' && problem && (
        <>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          {breadcrumbItem(`Solutions for "${problem.description.substring(0, 20)}..."`, !solution)}
        </>
      )}
      {solution && (
        <>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          {breadcrumbItem(`Analysis`, true)}
        </>
      )}
    </nav>
  );
}
