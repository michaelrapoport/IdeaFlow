import type { Problem, Solution } from '@/lib/types';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbsProps {
  problem: Problem | undefined;
  solution: Solution | undefined;
}

export function Breadcrumbs({ problem, solution }: BreadcrumbsProps) {
  const breadcrumbItem = (text: string, isActive = false) => (
    <span className={cn('text-sm', isActive ? 'font-medium text-foreground' : 'text-muted-foreground')}>
      {text}
    </span>
  );

  return (
    <nav className="flex items-center space-x-2" aria-label="Breadcrumb">
      {breadcrumbItem('Idea', !problem)}
      {problem && (
        <>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          {breadcrumbItem(`Problem: ${problem.description.substring(0, 20)}...`, !solution)}
        </>
      )}
      {solution && (
        <>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          {breadcrumbItem(`Solution: ${solution.description.substring(0, 20)}...`, true)}
        </>
      )}
    </nav>
  );
}
