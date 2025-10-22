import { useEffect, useRef, useState } from 'react';

// todo: remove mock functionality - Replace with actual experience data
const experiences = [
  {
    id: 1,
    year: '2023 - Present',
    title: 'Senior Web Designer',
    company: 'Digital Creative Agency',
    description: 'Leading design projects for major clients, creating responsive websites and innovative UI/UX solutions. Managing a team of junior designers and collaborating with developers to deliver high-quality digital products.'
  },
  {
    id: 2,
    year: '2021 - 2023',
    title: 'UI/UX Designer',
    company: 'Tech Startup Inc.',
    description: 'Designed user interfaces for mobile and web applications. Conducted user research and usability testing to improve product experience. Created design systems and component libraries.'
  },
  {
    id: 3,
    year: '2020 - 2021',
    title: 'Digital Marketing Specialist',
    company: 'Marketing Solutions Ltd.',
    description: 'Developed and executed digital marketing campaigns across multiple channels. Created engaging content and optimized websites for SEO. Analyzed campaign performance and provided data-driven insights.'
  },
  {
    id: 4,
    year: '2018 - 2020',
    title: 'Junior Web Designer',
    company: 'Creative Studio',
    description: 'Assisted in designing websites and landing pages for various clients. Learned industry best practices and developed foundational skills in web design and development.'
  }
];

export default function Experience() {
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
      id="experience" 
      ref={sectionRef}
      className="py-24 px-6"
    >
      <div className="container mx-auto max-w-4xl">
        <div 
          className="transition-all duration-700 ease-out"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(-50px)'
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
            Experience
          </h2>
          <p className="text-lg text-muted-foreground mb-16 text-center max-w-2xl mx-auto">
            My professional journey and career highlights
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-primary/30"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className="relative pl-8 md:pl-20 transition-all duration-700 ease-out"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
                  transitionDelay: `${(index + 1) * 150}ms`
                }}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-6 top-2 w-4 h-4 rounded-full bg-primary border-4 border-background"></div>

                <div 
                  className="hover-elevate active-elevate-2 p-6 rounded-lg transition-all duration-300 cursor-pointer"
                  onClick={() => console.log(`Experience ${exp.title} clicked`)}
                  data-testid={`experience-${exp.id}`}
                >
                  <div className="text-sm font-semibold text-primary mb-2">
                    {exp.year}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-1">
                    {exp.title}
                  </h3>
                  <div className="text-lg text-muted-foreground font-medium mb-3">
                    {exp.company}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {exp.description}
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
