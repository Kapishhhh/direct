import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ThemeToggle({ theme, onToggle }) {
  return (
    <Button
      size="icon"
      variant="ghost"
      onClick={onToggle}
      className="hover-elevate active-elevate-2"
      data-testid="button-theme-toggle"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </Button>
  );
}
