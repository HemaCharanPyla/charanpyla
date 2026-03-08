import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: '💻',
    title: 'Web Development',
    description:
      'Custom websites and web applications built with modern technologies like React, TypeScript, and Next.js.',
    features: ['Responsive Design', 'SEO Optimized', 'Fast Performance'],
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    description:
      'Beautiful, intuitive interfaces that enhance user experience and drive engagement.',
    features: ['User Research', 'Wireframing', 'Prototyping'],
  },
  {
    icon: '⚡',
    title: 'Performance Optimization',
    description:
      'Speed up your existing applications with advanced optimization techniques and best practices.',
    features: ['Code Splitting', 'Lazy Loading', 'Caching'],
  },
  {
    icon: '🤝',
    title: 'Consultation',
    description:
      'Technical guidance and strategy sessions to help you make informed decisions about your tech stack.',
    features: ['Architecture Review', 'Tech Stack Planning', 'Code Audit'],
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Animate header
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.services-header'),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Animate cards with stagger
    cardsRef.current.forEach((card, index) => {
      if (!card) return;

      gsap.fromTo(
        card,
        { opacity: 0, y: 50, rotateX: 10 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="services-header text-center mb-16">
          <h2 className="section-heading text-3xl inline-block">services --available</h2>
          <p className="text-muted-foreground mt-2">
            {'// Ready to collaborate on your next project'}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="group relative p-6 bg-card border border-border rounded-sm overflow-hidden transition-all duration-500 hover:border-primary/50"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
              </div>

              {/* Scanline sweep on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent translate-y-full group-hover:translate-y-[-100%] transition-transform duration-1000" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-12 h-12 mb-4 flex items-center justify-center text-2xl rounded-sm bg-primary/10 border border-primary/30 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-xs text-muted-foreground flex items-center gap-2"
                    >
                      <span className="text-primary">→</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border border-primary shadow-[0_0_20px_hsl(var(--primary)/0.3)]" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            {'// Have a project in mind?'}
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-hero inline-block"
          >
            Start a Conversation
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
