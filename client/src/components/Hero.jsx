import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Mail } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleDownloadCV = () => {
    console.log('Download CV clicked');
    // todo: remove mock functionality - Add actual CV download link
    alert('CV download feature will be implemented');
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden"
    >
      {/* Gradient background effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-chart-2/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          {/* Hi I am Kapish Sah - same line */}
          <div 
            className="transition-all duration-700 ease-out mb-6"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)'
            }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight">
              Hi I am <span className="text-primary">Kapish Sah</span>
            </h1>
          </div>

          {/* Roles */}
          <div 
            className="transition-all duration-700 ease-out delay-200 mb-8"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '200ms'
            }}
          >
            <h2 className="text-xl md:text-2xl lg:text-3xl text-foreground/90 font-semibold">
              Web Designer, UI/UX Designer, Digital Marketer
            </h2>
          </div>

          {/* Tagline */}
          <div 
            className="transition-all duration-700 ease-out delay-400 mb-10"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '400ms'
            }}
          >
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A passionate creative professional dedicated to crafting stunning digital experiences 
              that engage users and drive business growth.
            </p>
          </div>

          {/* Buttons - smaller size */}
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 ease-out delay-600"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '600ms'
            }}
          >
            <Button 
              onClick={handleDownloadCV}
              className="px-6 py-2 text-sm font-semibold hover-elevate active-elevate-2"
              data-testid="button-download-cv"
            >
              <Download className="mr-2 h-4 w-4" />
              Download CV
            </Button>
            <Button 
              variant="outline"
              onClick={scrollToContact}
              className="px-6 py-2 text-sm font-semibold hover-elevate active-elevate-2"
              data-testid="button-get-in-touch"
            >
              <Mail className="mr-2 h-4 w-4" />
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
