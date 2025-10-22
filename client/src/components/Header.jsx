import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Header({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/80 backdrop-blur-lg border-b border-border' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => scrollToSection('hero')}
            className="text-2xl font-bold text-foreground hover:text-primary transition-colors ml-4"
            data-testid="link-logo"
          >
            KS
          </button>
          
          <div className="flex items-center gap-8">
            <nav className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => scrollToSection('hero')}
                className="text-foreground/80 hover:text-primary transition-colors font-medium"
                data-testid="link-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-foreground/80 hover:text-primary transition-colors font-medium"
                data-testid="link-about"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('education')}
                className="text-foreground/80 hover:text-primary transition-colors font-medium"
                data-testid="link-education"
              >
                Education
              </button>
              <button 
                onClick={() => scrollToSection('experience')}
                className="text-foreground/80 hover:text-primary transition-colors font-medium"
                data-testid="link-experience"
              >
                Experience
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className="text-foreground/80 hover:text-primary transition-colors font-medium"
                data-testid="link-projects"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-foreground/80 hover:text-primary transition-colors font-medium"
                data-testid="link-contact"
              >
                Contact
              </button>
            </nav>

            <div className="mr-4">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
