'use client';

import type { ContextMenuData } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ContextMenuProps extends ContextMenuData {
  onDefine: (data: ContextMenuData) => void;
  onExplain: (data: ContextMenuData) => void;
}

export function ContextMenu({ x, y, word, contextText, onDefine, onExplain }: ContextMenuProps) {
  const menuData = { x, y, word, contextText };
  return (
    <Card
      className="absolute z-50 w-48 bg-background/80 backdrop-blur-sm"
      style={{ left: x, top: y }}
      onClick={(e) => e.stopPropagation()}
    >
      <CardContent className="p-2">
        <Button variant="ghost" className="w-full justify-start" onClick={() => onDefine(menuData)}>
          Define "{word}"
        </Button>
        <Button variant="ghost" className="w-full justify-start" onClick={() => onExplain(menuData)}>
          Explain "{word}"
        </Button>
      </CardContent>
    </Card>
  );
}
