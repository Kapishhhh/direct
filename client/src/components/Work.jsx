import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

// todo: remove mock functionality - Replace with actual project data
import ecommerceImage from '@assets/generated_images/E-commerce_website_mockup_2ea86b0c.png';
import mobileAppImage from '@assets/generated_images/Mobile_app_design_mockup_49ab8c10.png';
import dashboardImage from '@assets/generated_images/Dashboard_analytics_design_mockup_6882cd19.png';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A modern, responsive e-commerce website with seamless user experience and secure payment integration.',
    image: ecommerceImage,
    tags: ['React', 'Tailwind CSS', 'UI/UX'],
    link: '#'
  },
  {
    id: 2,
    title: 'Food Delivery App',
    description: 'Mobile-first design for a food delivery application with intuitive navigation and real-time tracking.',
    image: mobileAppImage,
    tags: ['Mobile Design', 'Figma', 'UX Research'],
    link: '#'
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    description: 'Professional dashboard interface with data visualization and comprehensive analytics features.',
    image: dashboardImage,
    tags: ['Dashboard', 'Data Viz', 'Bootstrap'],
    link: '#'
  }
];

export default function Work() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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

  return (
    <section 
      id="work" 
      ref={sectionRef}
      className="py-24 px-6 bg-muted/30"
    >
      <div className="container mx-auto max-w-6xl">
        <div 
          className="transition-all duration-700 ease-out"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(50px)'
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
            My Work
          </h2>
          <p className="text-lg text-muted-foreground mb-16 text-center max-w-2xl mx-auto">
            A showcase of my recent projects and creative solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="transition-all duration-700 ease-out"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
                transitionDelay: `${(index + 1) * 200}ms`
              }}
            >
              <Card 
                className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer group h-full"
                onClick={() => console.log(`Project ${project.title} clicked`)}
                data-testid={`card-project-${project.id}`}
              >
                <div className="relative overflow-hidden aspect-video">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300"></div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-background/90 backdrop-blur-sm p-2 rounded-full">
                      <ExternalLink className="h-5 w-5 text-foreground" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge 
                        key={tagIndex}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
