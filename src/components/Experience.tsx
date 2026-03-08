import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: 1,
    title: 'Founder & Lead Developer',
    company: 'Nex Gen Solutions',
    period: '2022 - Present',
    description:
      'Leading a team of developers to create innovative web solutions for clients worldwide. Architecting scalable applications and driving technical decisions.',
    highlights: [
      'Founded and scaled the company',
      'Delivered 50+ successful projects',
      'Built a team of 5 developers',
    ],
  },
  {
    id: 2,
    title: 'Frontend Developer',
    company: 'Freelance',
    period: '2021 - 2022',
    description:
      'Developed custom websites and web applications for various clients, focusing on React and modern JavaScript frameworks.',
    highlights: [
      'Completed 30+ freelance projects',
      'Specialized in React development',
      'Built responsive, accessible UIs',
    ],
  },
  {
    id: 3,
    title: 'Web Development Intern',
    company: 'Tech Startup',
    period: '2020 - 2021',
    description:
      'Learned the fundamentals of web development while contributing to real-world projects and building a strong foundation in HTML, CSS, and JavaScript.',
    highlights: [
      'Learned industry best practices',
      'Contributed to production code',
      'Gained agile experience',
    ],
  },
];

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const items = sectionRef.current.querySelectorAll('.timeline-item');

    gsap.fromTo(
      items,
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Animate the timeline line
    const line = sectionRef.current.querySelector('.timeline-line-animated');
    if (line) {
      gsap.fromTo(
        line,
        { height: '0%' },
        {
          height: '100%',
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="section-heading text-3xl">history --log</h2>
          <p className="text-muted-foreground mt-2">
            {'// Retrieving experience logs...'}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-border">
            <div className="timeline-line-animated absolute top-0 left-0 w-full bg-gradient-to-b from-primary to-secondary" />
          </div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`timeline-item opacity-0 relative flex ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-2.5 md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))] z-10" />

                {/* Content */}
                <div
                  className={`ml-10 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}
                >
                  <div className="p-6 bg-card border border-border rounded-sm hover:border-primary/50 transition-all duration-300 group">
                    {/* Period */}
                    <span className="inline-block px-3 py-1 text-xs font-mono text-primary bg-primary/10 border border-primary/30 mb-3">
                      {exp.period}
                    </span>

                    {/* Title & Company */}
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-secondary text-sm mb-3">{exp.company}</p>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm mb-4">
                      {exp.description}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-1">
                      {exp.highlights.map((highlight, hIndex) => (
                        <li
                          key={hIndex}
                          className="text-xs text-muted-foreground flex items-center gap-2"
                        >
                          <span className="text-primary">▹</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
