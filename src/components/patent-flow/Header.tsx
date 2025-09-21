import { FlaskConical, Palette, Sun, Moon } from 'lucide-react';
import React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface HeaderProps {
    onSetTheme: (theme: string) => void;
    cycleCount: number;
}

const themes = ['default', 'blue', 'green', 'orange'];

export function Header({ onSetTheme, cycleCount }: HeaderProps) {
  const [isDark, setIsDark] = React.useState(true);

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark');
    setIsDark(!isDark);
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <div className="mr-4 flex items-center gap-4">
          <div className="flex items-center">
            <FlaskConical className="h-6 w-6 mr-2 text-primary" />
            <span className="font-bold font-headline">PatentIdeaFlow</span>
          </div>
          {cycleCount > 0 && <Badge variant="secondary">Cycle: {cycleCount}</Badge>}
        </div>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Palette className="h-5 w-5" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    {themes.map(theme => (
                        <DropdownMenuItem key={theme} onClick={() => onSetTheme(theme)}>
                           <div className="w-4 h-4 rounded-full mr-2" data-theme-swatch={theme}></div>
                           <span className="capitalize">{theme}</span>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
