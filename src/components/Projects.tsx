import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Nex Gen Solutions',
    description: 'Full-stack web agency platform with modern design and seamless UX',
    tech: ['React', 'TypeScript', 'TailwindCSS', 'Node.js'],
    status: 'Production',
    type: 'Web Application',
  },
  {
    title: 'E-Commerce Dashboard',
    description: 'Real-time analytics dashboard for online retail management',
    tech: ['React', 'Chart.js', 'Firebase', 'Redux'],
    status: 'Completed',
    type: 'Dashboard',
  },
  {
    title: 'Portfolio Generator',
    description: 'Automated portfolio website generator with custom themes',
    tech: ['Python', 'Flask', 'React', 'PostgreSQL'],
    status: 'In Progress',
    type: 'Tool',
  },
  {
    title: 'Task Management API',
    description: 'RESTful API for task and project management applications',
    tech: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    status: 'Completed',
    type: 'API',
  },
];

const scrambleChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*';

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [scrambledTexts, setScrambledTexts] = useState<string[]>(
    projects.map((p) => p.title)
  );

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current.querySelectorAll('.project-animate'),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  // Scramble effect on hover
  useEffect(() => {
    if (hoveredIndex === null) {
      setScrambledTexts(projects.map((p) => p.title));
      return;
    }

    const originalTitle = projects[hoveredIndex].title;
    let iterations = 0;
    const maxIterations = originalTitle.length;

    const interval = setInterval(() => {
      setScrambledTexts((prev) => {
        const newTexts = [...prev];
        newTexts[hoveredIndex] = originalTitle
          .split('')
          .map((char, index) => {
            if (index < iterations) return originalTitle[index];
            return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
          })
          .join('');
        return newTexts;
      });

      iterations++;
      if (iterations > maxIterations) {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [hoveredIndex]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="project-animate opacity-0 mb-12">
          <h2 className="section-heading text-3xl">projects --showcase</h2>
          <p className="text-muted-foreground mt-2">
            {'// Decrypting project archives...'}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="project-animate opacity-0 project-card group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative p-6 bg-card border border-border rounded-sm h-full transition-all duration-300 hover:border-primary/50">
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-2 py-1 text-xs font-mono ${
                      project.status === 'Production'
                        ? 'text-primary bg-primary/10 border border-primary/30'
                        : project.status === 'In Progress'
                        ? 'text-yellow-500 bg-yellow-500/10 border border-yellow-500/30'
                        : 'text-secondary bg-secondary/10 border border-secondary/30'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Project Type */}
                <p className="text-xs text-muted-foreground mb-2 font-mono">
                  {'// '}{project.type}
                </p>

                {/* Title with scramble effect */}
                <h3 className="text-xl font-bold text-foreground mb-3 font-mono group-hover:text-primary transition-colors">
                  {scrambledTexts[index]}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs text-muted-foreground border border-border bg-muted/50 rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Hover indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="project-animate opacity-0 text-center mt-12">
          <a
            href="https://github.com/HemaCharanPyla"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors group"
          >
            <span className="font-mono">{'>'} View all projects on GitHub</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
