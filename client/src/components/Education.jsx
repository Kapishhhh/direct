import { useEffect, useRef, useState } from 'react';

// todo: remove mock functionality - Replace with actual education data
const educationData = [
  {
    id: 1,
    year: '2016 - 2020',
    degree: 'Bachelor of Technology in Computer Science',
    institution: 'University of Technology',
    description: 'Graduated with honors. Specialized in web technologies, user interface design, and software engineering. Active member of the design club and tech society.'
  },
  {
    id: 2,
    year: '2014 - 2016',
    degree: 'Higher Secondary Education',
    institution: 'Central High School',
    description: 'Completed with distinction in Science stream. Developed early interest in programming and graphic design.'
  },
  {
    id: 3,
    year: '2020 - 2021',
    degree: 'UI/UX Design Certification',
    institution: 'Design Institute Online',
    description: 'Comprehensive program covering user research, wireframing, prototyping, and usability testing. Completed 5 real-world projects.'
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
      <div className="container mx-auto max-w-4xl">
        <div 
          className="transition-all duration-700 ease-out"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(50px)'
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
            Education
          </h2>
          <p className="text-lg text-muted-foreground mb-16 text-center max-w-2xl mx-auto">
            My academic background and certifications
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-primary/30"></div>

          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <div
                key={edu.id}
                className="relative pl-8 md:pl-20 transition-all duration-700 ease-out"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
                  transitionDelay: `${(index + 1) * 150}ms`
                }}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-6 top-2 w-4 h-4 rounded-full bg-primary border-4 border-background"></div>

                <div 
                  className="hover-elevate active-elevate-2 p-6 rounded-lg transition-all duration-300 cursor-pointer"
                  onClick={() => console.log(`Education ${edu.degree} clicked`)}
                  data-testid={`education-${edu.id}`}
                >
                  <div className="text-sm font-semibold text-primary mb-2">
                    {edu.year}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-1">
                    {edu.degree}
                  </h3>
                  <div className="text-lg text-muted-foreground font-medium mb-3">
                    {edu.institution}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
