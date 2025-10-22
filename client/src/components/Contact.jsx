import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Linkedin, Github, Twitter } from 'lucide-react';

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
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

  const handleSubmit = (e) => {
    e.preventDefault();
    // todo: remove mock functionality - Add actual form submission
    console.log('Form submitted:', formData);
    alert(`Thank you ${formData.name}! Your message has been sent.`);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-24 px-6 bg-muted/30"
    >
      <div className="container mx-auto max-w-4xl">
        <div 
          className="text-center transition-all duration-700 ease-out mb-12"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(50px)'
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Contact Me
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities 
            to be part of your vision.
          </p>
        </div>

        {/* Contact Form */}
        <div 
          className="transition-all duration-700 ease-out delay-200 mb-12"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
            transitionDelay: '200ms'
          }}
        >
          <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
            <div>
              <Input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full"
                data-testid="input-name"
              />
            </div>
            <div>
              <Input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full"
                data-testid="input-email"
              />
            </div>
            <div>
              <Textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full resize-none"
                data-testid="input-message"
              />
            </div>
            <Button 
              type="submit"
              size="lg"
              className="w-full hover-elevate transition-transform active:scale-95"
              data-testid="button-send"
            >
              Send Message
            </Button>
          </form>
        </div>

        {/* Social Links */}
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
            className="hover-elevate transition-transform active:scale-95"
            onClick={() => console.log('LinkedIn clicked')}
            data-testid="button-linkedin"
          >
            <Linkedin className="h-6 w-6" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="hover-elevate transition-transform active:scale-95"
            onClick={() => console.log('Github clicked')}
            data-testid="button-github"
          >
            <Github className="h-6 w-6" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="hover-elevate transition-transform active:scale-95"
            onClick={() => console.log('Twitter clicked')}
            data-testid="button-twitter"
          >
            <Twitter className="h-6 w-6" />
          </Button>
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
