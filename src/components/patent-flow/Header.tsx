import { FlaskConical } from 'lucide-react';
import React from 'react';

export function Header({ children }: { children?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <div className="mr-4 flex items-center">
          <FlaskConical className="h-6 w-6 mr-2 text-primary" />
          <span className="font-bold font-headline">PatentIdeaFlow</span>
        </div>
        {children}
      </div>
    </header>
  );
}

    