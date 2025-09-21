import { AutonomousAgentResult } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LoadingSpinner } from '../icons';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { CheckCircle2, AlertTriangle, Wand2, Lightbulb, Zap } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

interface AgentAnalysisViewProps {
    result: AutonomousAgentResult | null;
    isLoading: boolean;
}

export function AgentAnalysisView({ result, isLoading }: AgentAnalysisViewProps) {
    if (isLoading) {
        return (
            <Card className="bg-card/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline">
                        <Zap className="w-6 h-6 text-primary animate-pulse" />
                        <span>Agent is thinking...</span>
                    </CardTitle>
                    <CardDescription>
                        The autonomous agent is performing a full analysis cycle. This may take a moment.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center py-12">
                    <LoadingSpinner className="w-12 h-12" />
                </CardContent>
            </Card>
        );
    }
    
    if (!result) {
        return null;
    }

    const { analysisSummary, thoughtProcess } = result;

    return (
        <Card className="bg-card/50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                    <Zap className="w-6 h-6 text-primary" />
                    <span>Agent Analysis Complete</span>
                </CardTitle>
                <CardDescription>
                    The agent has completed its analysis. Here is a summary of the findings.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="multiple" defaultValue={['summary', 'thought-process']} className="w-full space-y-4">
                    <AccordionItem value="summary" className="border-b-0 rounded-lg border bg-background/50 border-primary/30">
                        <AccordionTrigger className="px-4 text-lg font-semibold hover:no-underline">
                           Summary
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pt-2 space-y-4">
                            <div>
                                <h4 className="flex items-center gap-2 font-semibold"><Lightbulb className="w-4 h-4 text-yellow-400" />Identified Problem</h4>
                                <p className="text-muted-foreground pl-6">{analysisSummary.problem}</p>
                            </div>
                            <div>
                                <h4 className="flex items-center gap-2 font-semibold"><Wand2 className="w-4 h-4 text-accent" />Proposed Solution</h4>
                                <p className="text-muted-foreground pl-6">{analysisSummary.solution}</p>
                            </div>
                             <div>
                                <h4 className="flex items-center gap-2 font-semibold"><CheckCircle2 className="w-4 h-4 text-green-400" />Key Benefits</h4>
                                <ul className="list-disc text-muted-foreground pl-12">
                                    {analysisSummary.benefits.map((item, i) => <li key={i}>{item}</li>)}
                                </ul>
                            </div>
                             <div>
                                <h4 className="flex items-center gap-2 font-semibold"><AlertTriangle className="w-4 h-4 text-red-400" />Potential Risks</h4>
                                 <ul className="list-disc text-muted-foreground pl-12">
                                    {analysisSummary.risks.map((item, i) => <li key={i}>{item}</li>)}
                                </ul>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="thought-process" className="border-b-0 rounded-lg border bg-background/50 border-border">
                        <AccordionTrigger className="px-4 text-lg font-semibold hover:no-underline">
                           Agent's Thought Process
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pt-2">
                           <ScrollArea className="h-48">
                            <div className="relative pl-6">
                                <div className="absolute left-[30px] top-4 bottom-4 w-0.5 bg-border -translate-x-1/2"></div>
                                {thoughtProcess.map((step, index) => (
                                <div key={index} className="relative mb-6">
                                    <div className="absolute left-[30px] top-1.5 w-4 h-4 bg-primary rounded-full -translate-x-1/2 border-4 border-background"></div>
                                    <div className="pl-8">
                                        <p className="font-semibold">{step.step}</p>
                                        <p className="text-sm text-muted-foreground">{step.summary}</p>
                                    </div>
                                </div>
                                ))}
                            </div>
                           </ScrollArea>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
        </Card>
    );
}

    