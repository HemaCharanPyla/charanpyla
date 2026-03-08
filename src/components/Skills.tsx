import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    name: 'Languages',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'JavaScript', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'HTML5', level: 98 },
      { name: 'CSS3', level: 95 },
    ],
  },
  {
    name: 'Frameworks',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Angular', level: 75 },
      { name: 'TailwindCSS', level: 98 },
      { name: 'Node.js', level: 70 },
    ],
  },
  {
    name: 'Tools & Platforms',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Netlify', level: 92 },
      { name: 'Vercel', level: 95 },
      { name: 'Figma', level: 80 },
    ],
  },
];

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const skillBarsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Animate section entrance
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.skills-animate'),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Animate skill bars
    skillBarsRef.current.forEach((bar) => {
      if (!bar) return;
      const targetWidth = bar.dataset.level + '%';
      
      gsap.fromTo(
        bar,
        { width: '0%' },
        {
          width: targetWidth,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bar,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });
  }, []);

  let barIndex = 0;

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-5" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="skills-animate opacity-0 mb-12">
          <h2 className="section-heading text-3xl">skills --list</h2>
          <p className="text-muted-foreground mt-2">
            {'// Loading skill modules...'}
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.name}
              className="skills-animate opacity-0 p-6 bg-card border border-border rounded-sm"
              style={{ animationDelay: `${catIndex * 0.1}s` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <h3 className="text-lg font-semibold text-foreground">
                  {category.name}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill) => {
                  const currentIndex = barIndex++;
                  return (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-foreground">{skill.name}</span>
                        <span className="text-xs text-primary font-mono">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="skill-bar">
                        <div
                          ref={(el) => {
                            if (el) skillBarsRef.current[currentIndex] = el;
                          }}
                          data-level={skill.level}
                          className="skill-bar-fill"
                          style={{ width: '0%' }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Icons */}
        <div className="skills-animate opacity-0 mt-16 text-center">
          <p className="text-muted-foreground text-sm mb-6">
            {'// Primary technologies'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Python', 'React', 'TypeScript', 'TailwindCSS', 'Node.js', 'Git'].map(
              (tech) => (
                <div
                  key={tech}
                  className="px-6 py-3 border border-border bg-card hover:border-primary hover:neon-border transition-all duration-300 cursor-default"
                >
                  <span className="text-foreground font-mono text-sm">{tech}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
