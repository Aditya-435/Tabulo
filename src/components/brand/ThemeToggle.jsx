import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../ui/Button';
import { Tooltip } from '../ui/Tooltip';

export function ThemeToggle({ size = 'md' }) {
  const { theme, toggleTheme } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <Tooltip content={`Switch to ${next} mode`} side="bottom">
      <Button
        variant="ghost"
        size={size}
        iconOnly
        iconLeft={theme === 'dark' ? <Sun /> : <Moon />}
        onClick={toggleTheme}
        aria-pressed={theme === 'dark'}
      >
        Dark mode
      </Button>
    </Tooltip>
  );
}
