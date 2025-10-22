import { useState } from 'react';
import Header from '../Header';

export default function HeaderExample() {
  const [theme, setTheme] = useState('light');

  return (
    <Header 
      theme={theme} 
      onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
    />
  );
}
