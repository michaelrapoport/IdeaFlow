import { Book, FileText, Search } from 'lucide-react';
import type { RelatedWork } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

interface RelatedWorkListProps {
  relatedWork: RelatedWork[] | undefined;
  onSelectWork: (work: RelatedWork) => void;
}

export function RelatedWorkList({ relatedWork, onSelectWork }: RelatedWorkListProps) {
  if (!relatedWork) return null;

  return (
    <Card className="h-full bg-black/40 backdrop-blur-sm border border-white/10 text-white/90 shadow-2xl flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg font-headline text-primary-foreground/80">Related Patents & Research</CardTitle>
        {relatedWork.length === 0 && (
            <CardDescription className="text-white/60 pt-2">No direct patents or publications were found for this specific problem during the search.</CardDescription>
        )}
      </CardHeader>
      {relatedWork.length > 0 ? (
        <CardContent className="flex-grow overflow-hidden">
          <ScrollArea className="h-full">
            <div className="space-y-3 pr-4">
            {relatedWork.map((work, index) => (
                <div
                    key={index}
                    onClick={() => onSelectWork(work)}
                    className={cn(
                        'p-3 rounded-lg border border-white/20 cursor-pointer transition-all duration-300 stagger-in bg-white/5 hover:bg-white/10 hover:border-accent',
                    )}
                    style={{ animationDelay: `${index * 100}ms` }}
                >
                    <div className="flex items-start gap-3">
                        {work.type === 'patent' ? <FileText className="w-4 h-4 mt-1 text-accent flex-shrink-0" /> : <Book className="w-4 h-4 mt-1 text-accent flex-shrink-0" />}
                        <div>
                            <p className="font-medium line-clamp-1">{work.title}</p>
                            <p className="text-sm text-white/60 line-clamp-2">{work.summary}</p>
                        </div>
                    </div>
                </div>
            ))}
            </div>
            </ScrollArea>
        </CardContent>
      ) : (
        <CardContent className="flex-grow flex items-center justify-center">
            <div className="text-center text-white/60">
                <Search className="mx-auto h-12 w-12 mb-4" />
                <p className="font-semibold">No Related Work Found</p>
                <p className="text-sm">The AI will generate novel solutions.</p>
            </div>
        </CardContent>
      )}
    </Card>
  );
}
