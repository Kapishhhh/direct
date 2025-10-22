import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Mail, Phone, MapPin, Send, Linkedin, Github, Twitter } from 'lucide-react';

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
      <div className="container mx-auto max-w-6xl">
        <div 
          className="text-center transition-all duration-700 ease-out mb-16"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(50px)'
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Get in Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Have a question or want to work together? Feel free to reach out. I'm always open to discussing new projects, creative ideas, or opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left side - Contact Info */}
          <div 
            className="lg:col-span-1 space-y-6 transition-all duration-700 ease-out delay-200"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
              transitionDelay: '200ms'
            }}
          >
            {/* Email */}
            <Card className="p-6 hover-elevate transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="text-sm font-medium text-foreground">your.email@example.com</p>
                </div>
              </div>
            </Card>

            {/* Phone */}
            <Card className="p-6 hover-elevate transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Phone</p>
                  <p className="text-sm font-medium text-foreground">+1 (555) 123-4567</p>
                </div>
              </div>
            </Card>

            {/* Location */}
            <Card className="p-6 hover-elevate transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Location</p>
                  <p className="text-sm font-medium text-foreground">Your City, Country</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Right side - Contact Form */}
          <div 
            className="lg:col-span-2 transition-all duration-700 ease-out delay-400"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
              transitionDelay: '400ms'
            }}
          >
            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-foreground mb-2 block">
                    Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-foreground mb-2 block">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-medium text-foreground mb-2 block">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Your message..."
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
                  className="w-full transition-all duration-300 hover:shadow-xl active:scale-95"
                  data-testid="button-send"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>

        {/* Social Links */}
        <div 
          className="flex justify-center gap-6 mt-12 transition-all duration-700 ease-out delay-600"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
            transitionDelay: '600ms'
          }}
        >
          <Button
            size="icon"
            variant="ghost"
            className="hover-elevate transition-all duration-300 hover:shadow-lg active:scale-95"
            onClick={() => console.log('LinkedIn clicked')}
            data-testid="button-linkedin"
          >
            <Linkedin className="h-6 w-6" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="hover-elevate transition-all duration-300 hover:shadow-lg active:scale-95"
            onClick={() => console.log('Github clicked')}
            data-testid="button-github"
          >
            <Github className="h-6 w-6" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="hover-elevate transition-all duration-300 hover:shadow-lg active:scale-95"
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
