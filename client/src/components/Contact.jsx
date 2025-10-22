import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Mail, Linkedin, Github, Twitter } from 'lucide-react';

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleGetInTouch = () => {
    // todo: remove mock functionality - Add actual contact form or email link
    console.log('Get in touch clicked');
    window.location.href = 'mailto:kapish.sah@example.com';
  };

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-24 px-6 bg-muted/30"
    >
      <div className="container mx-auto max-w-4xl">
        <div 
          className="text-center transition-all duration-700 ease-out"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(50px)'
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Let's Work Together
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities 
            to be part of your vision.
          </p>

          <div 
            className="transition-all duration-700 ease-out delay-200"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
              transitionDelay: '200ms'
            }}
          >
            <Button 
              size="lg"
              onClick={handleGetInTouch}
              className="px-10 py-6 text-lg font-semibold hover-elevate active-elevate-2 mb-12"
              data-testid="button-contact"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
          </div>

          <div 
            className="flex justify-center gap-6 transition-all duration-700 ease-out delay-400"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
              transitionDelay: '400ms'
            }}
          >
            <Button
              size="icon"
              variant="ghost"
              className="hover-elevate active-elevate-2"
              onClick={() => console.log('LinkedIn clicked')}
              data-testid="button-linkedin"
            >
              <Linkedin className="h-6 w-6" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="hover-elevate active-elevate-2"
              onClick={() => console.log('Github clicked')}
              data-testid="button-github"
            >
              <Github className="h-6 w-6" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="hover-elevate active-elevate-2"
              onClick={() => console.log('Twitter clicked')}
              data-testid="button-twitter"
            >
              <Twitter className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="container mx-auto max-w-6xl mt-20 pt-8 border-t border-border">
        <div className="text-center text-muted-foreground">
          <p>© 2025 Kapish Sah. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
