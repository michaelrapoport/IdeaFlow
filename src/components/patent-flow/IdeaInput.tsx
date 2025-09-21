import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/icons';
import { Wand2 } from 'lucide-react';

interface IdeaInputProps {
  idea: string;
  onIdeaChange: (idea: string) => void;
  onStart: () => void;
  isLoading: boolean;
}

export function IdeaInput({ idea, onIdeaChange, onStart, isLoading }: IdeaInputProps) {
  return (
    <Card className="float-animation bg-card/80 backdrop-blur-sm border-primary/20 shadow-xl shadow-primary/10">
      <CardHeader>
        <CardTitle className="text-2xl font-headline text-primary">
          Start Your Innovation Journey
        </CardTitle>
        <CardDescription>
          Enter your patent idea below to begin the AI-powered refinement process.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="e.g., A solar-powered drone that autonomously plants trees in deforested areas..."
          value={idea}
          onChange={(e) => onIdeaChange(e.target.value)}
          rows={6}
          className="text-base"
        />
      </CardContent>
      <CardFooter>
        <Button onClick={onStart} disabled={isLoading || !idea.trim()} size="lg" className="w-full">
          {isLoading ? (
            <><LoadingSpinner className="mr-2" /> Analyzing...</>
          ) : (
            <><Wand2 className="mr-2" />Start Analysis</>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
