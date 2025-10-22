import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Mail } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef(null);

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
      ref={heroRef}
      className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden"
    >
      {/* Gradient background effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-chart-2/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          {/* Animated text sections */}
          <div 
            className="transition-all duration-700 ease-out"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)'
            }}
          >
            <p className="text-lg md:text-xl text-muted-foreground mb-4 font-medium">
              Hi, I am
            </p>
          </div>

          <div 
            className="transition-all duration-700 ease-out delay-200"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '200ms'
            }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 tracking-tight">
              Kapish Sah
            </h1>
          </div>

          <div 
            className="transition-all duration-700 ease-out delay-400"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '400ms'
            }}
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-foreground/90 mb-8 font-semibold">
              Web Designer • Digital Marketer • UI/UX Designer
            </h2>
          </div>

          <div 
            className="transition-all duration-700 ease-out delay-600"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '600ms'
            }}
          >
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              A passionate creative professional dedicated to crafting stunning digital experiences 
              that engage users and drive business growth.
            </p>
          </div>

          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 ease-out delay-800"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '800ms'
            }}
          >
            <Button 
              size="lg"
              onClick={handleDownloadCV}
              className="px-8 py-6 text-base font-semibold hover-elevate active-elevate-2"
              data-testid="button-download-cv"
            >
              <Download className="mr-2 h-5 w-5" />
              Download CV
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={scrollToContact}
              className="px-8 py-6 text-base font-semibold hover-elevate active-elevate-2"
              data-testid="button-get-in-touch"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
