import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

// todo: remove mock functionality - Replace with actual education data
const educationData = [
  {
    id: 1,
    degree: 'Bachelor of Computer Science',
    institution: 'University Name',
    year: '2016 - 2020',
    description: 'Specialized in software engineering and web development'
  },
  {
    id: 2,
    degree: 'High School Diploma',
    institution: 'School Name',
    year: '2014 - 2016',
    description: 'Focus on Mathematics and Computer Science'
  }
];

export default function Education() {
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
      id="education" 
      ref={sectionRef}
      className="py-24 px-6 bg-muted/30"
    >
      <div className="container mx-auto max-w-6xl">
        <div 
          className="transition-all duration-700 ease-out mb-16"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(50px)'
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center">
            Education
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {educationData.map((edu, index) => (
            <div
              key={edu.id}
              className="transition-all duration-700 ease-out"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
                transitionDelay: `${(index + 1) * 200}ms`
              }}
            >
              <Card 
                className="p-6 hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer h-full"
                onClick={() => console.log(`Education ${edu.degree} clicked`)}
                data-testid={`education-${edu.id}`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <GraduationCap className="h-6 w-6 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-primary font-semibold mb-1">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-muted-foreground mb-2">
                      {edu.year}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {edu.description}
                    </p>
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
