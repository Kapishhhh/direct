import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import profileImage from '@assets/generated_images/Professional_developer_headshot_portrait_52263173.png';

export default function About() {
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

  const skills = [
    'React',
    'JavaScript',
    'HTML/CSS',
    'Tailwind CSS',
    'Bootstrap',
    'UI/UX Design',
    'Figma',
    'SEO',
    'Digital Marketing',
    'Responsive Design'
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-24 px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <div 
          className="transition-all duration-700 ease-out"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(-50px)'
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-center">
            About Me
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Profile Image */}
          <div 
            className="transition-all duration-700 ease-out delay-200 mx-auto md:mx-0"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
              transitionDelay: '200ms'
            }}
          >
            <div className="relative">
              <img 
                src={profileImage}
                alt="Kapish Sah"
                className="w-48 h-48 rounded-full object-cover border-4 border-primary/20 shadow-lg"
                data-testid="img-profile"
              />
              <div className="absolute inset-0 rounded-full bg-primary/10 -z-10 blur-xl"></div>
            </div>
          </div>

          {/* Content */}
          <div 
            className="flex-1 transition-all duration-700 ease-out delay-400"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
              transitionDelay: '400ms'
            }}
          >
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="text-bio">
              I'm a versatile designer and developer with a passion for creating beautiful, 
              functional digital experiences. With expertise spanning web design, digital marketing, 
              and UI/UX design, I bring a holistic approach to every project.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              My goal is to bridge the gap between design and functionality, creating solutions 
              that not only look great but also deliver measurable results for businesses and users alike.
            </p>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge 
                    key={index}
                    variant="secondary"
                    className="px-4 py-2 text-sm font-medium hover-elevate active-elevate-2 cursor-default"
                    data-testid={`badge-skill-${index}`}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
