import { AlertTriangle, CheckCircle2, GitCommitHorizontal, PlusCircle } from 'lucide-react';
import type { Analysis } from '@/lib/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { Button } from '../ui/button';

interface AnalysisViewProps {
  analysis: Analysis | null | undefined;
  isLoading: boolean;
  onContextMenu: (e: React.MouseEvent, contextText: string) => void;
  onAddProblem: (problem: string) => void;
}

export function AnalysisView({ analysis, isLoading, onContextMenu, onAddProblem }: AnalysisViewProps) {
  if (isLoading) {
    return <AnalysisViewSkeleton />;
  }

  if (!analysis) {
    return null;
  }

  const sections = [
    { title: 'Benefits', data: analysis.benefits, icon: CheckCircle2, color: 'text-green-400', fill: 'var(--color-benefits)' },
    { title: 'Risks', data: analysis.risks, icon: AlertTriangle, color: 'text-red-400', fill: 'var(--color-risks)' },
    { title: 'Tradeoffs', data: analysis.tradeoffs, icon: GitCommitHorizontal, color: 'text-yellow-400', fill: 'var(--color-tradeoffs)' },
  ];

  const chartData = sections.map(s => ({ name: s.title, value: s.data.length, fill: s.fill }));
  const newProblemsSection = { title: 'New Problems Introduced', data: analysis.additionalProblems, icon: PlusCircle, color: 'text-blue-400', borderColor: 'border-blue-400/30' };

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle className="font-headline">Solution Analysis</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} stroke="hsl(var(--foreground))" width={80} />
                <Bar dataKey="value" barSize={20} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <style jsx global>{`
            :root {
              --color-benefits: hsl(var(--chart-2));
              --color-risks: hsl(var(--chart-5));
              --color-tradeoffs: hsl(var(--chart-4));
            }
          `}</style>

          <Accordion type="multiple" defaultValue={[...sections.map(s => s.title), newProblemsSection.title]} className="w-full space-y-2">
            {[...sections, newProblemsSection].map((section, index) => section.data.length > 0 && (
              <AccordionItem key={section.title} value={section.title} className={cn("border-b-0 rounded-lg border bg-background/50", 'border-border')}>
                <AccordionTrigger className="px-4 text-lg font-semibold hover:no-underline">
                  <div className={cn("flex items-center gap-2", section.color)}>
                    <section.icon className="w-5 h-5" />
                    <span>{section.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pt-2">
                  <ul className="space-y-2 text-muted-foreground" onContextMenu={(e) => onContextMenu(e, section.data.join(' '))}>
                    {section.data.map((item, i) => (
                      <li key={i} className="stagger-in flex justify-between items-center" style={{ animationDelay: `${(index * 2 + i) * 50}ms` }}>
                        <span>{item}</span>
                        {section.title === newProblemsSection.title && (
                           <Button variant="ghost" size="sm" onClick={() => onAddProblem(item)}>
                                <PlusCircle className="w-4 h-4 mr-2" /> Add to Problems
                           </Button>
                        )}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </CardContent>
    </Card>
  );
}

function AnalysisViewSkeleton() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Analyzing Solution...</CardTitle>
                <CardDescription>The AI is weighing the benefits, risks, and tradeoffs.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-40 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </CardContent>
        </Card>
    );
}
