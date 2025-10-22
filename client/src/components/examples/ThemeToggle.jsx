import { useState } from 'react';
import ThemeToggle from '../ThemeToggle';

export default function ThemeToggleExample() {
  const [theme, setTheme] = useState('light');

  return (
    <div className="p-4">
      <ThemeToggle 
        theme={theme} 
        onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
      />
    </div>
  );
}
