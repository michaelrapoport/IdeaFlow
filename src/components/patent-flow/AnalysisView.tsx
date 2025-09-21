import { AlertTriangle, CheckCircle2, GitCommitHorizontal, PlusCircle } from 'lucide-react';
import type { Analysis } from '@/lib/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface AnalysisViewProps {
  analysis: Analysis | null | undefined;
  isLoading: boolean;
  onContextMenu: (e: React.MouseEvent, contextText: string) => void;
}

export function AnalysisView({ analysis, isLoading, onContextMenu }: AnalysisViewProps) {
  if (isLoading) {
    return <AnalysisViewSkeleton />;
  }

  if (!analysis) {
    return null;
  }

  const sections = [
    { title: 'Benefits', data: analysis.benefits, icon: CheckCircle2, color: 'text-green-400', borderColor: 'border-green-400/30' },
    { title: 'Risks', data: analysis.risks, icon: AlertTriangle, color: 'text-red-400', borderColor: 'border-red-400/30' },
    { title: 'Tradeoffs', data: analysis.tradeoffs, icon: GitCommitHorizontal, color: 'text-yellow-400', borderColor: 'border-yellow-400/30' },
    { title: 'New Problems', data: analysis.additionalProblems, icon: PlusCircle, color: 'text-blue-400', borderColor: 'border-blue-400/30' },
  ];

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle className="font-headline">Solution Analysis</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" defaultValue={sections.map(s => s.title)} className="w-full space-y-2">
          {sections.map((section, index) => section.data.length > 0 && (
            <AccordionItem key={section.title} value={section.title} className={cn("border-b-0 rounded-lg border bg-background/50", section.borderColor)}>
              <AccordionTrigger className="px-4 text-lg font-semibold hover:no-underline">
                <div className={cn("flex items-center gap-2", section.color)}>
                  <section.icon className="w-5 h-5" />
                  <span>{section.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pt-2">
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground" onContextMenu={(e) => onContextMenu(e, section.data.join(' '))}>
                  {section.data.map((item, i) => (
                    <li key={i} className="stagger-in" style={{ animationDelay: `${(index * 2 + i) * 50}ms` }}>{item}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}

function AnalysisViewSkeleton() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Solution Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-16 w-full" />
            </CardContent>
        </Card>
    );
}

    