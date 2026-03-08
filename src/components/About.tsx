import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const aboutPoints = [
  { command: 'role', output: 'Founder & Lead Developer at Nex Gen Solutions' },
  { command: 'status', output: 'Open to collaborations and exciting projects' },
  { command: 'seeking', output: 'Help with advanced React architecture' },
  { command: 'learning', output: 'AI/ML integration for web applications' },
  { command: 'expertise', output: 'Web Development, UI/UX, Frontend Systems' },
  { command: 'fun_fact', output: 'Can build a fully functional website in 10 minutes' },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const elements = sectionRef.current.querySelectorAll('.about-animate');

    gsap.fromTo(
      elements,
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
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Terminal typing animation
    if (terminalRef.current) {
      const lines = terminalRef.current.querySelectorAll('.terminal-line');
      gsap.fromTo(
        lines,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: terminalRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="about-animate opacity-0 mb-12">
          <h2 className="section-heading text-3xl">whoami</h2>
          <p className="text-muted-foreground mt-2">
            {'// Decrypting personal data...'}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Text Content */}
          <div className="about-animate opacity-0 space-y-6">
            <p className="text-lg text-foreground leading-relaxed">
              I'm a passionate web developer based in{' '}
              <span className="text-primary">Nellore, Andhra Pradesh, India</span>.
              As the founder of Nex Gen Solutions, I specialize in creating
              cutting-edge web experiences that push the boundaries of what's
              possible in the browser.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My journey in tech started with curiosity and evolved into an
              obsession with clean code and beautiful interfaces. I believe in
              the power of technology to transform businesses and lives.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              <span className="px-3 py-1 text-xs border border-primary/30 text-primary bg-primary/5">
                React Expert
              </span>
              <span className="px-3 py-1 text-xs border border-secondary/30 text-secondary bg-secondary/5">
                UI/UX Focused
              </span>
              <span className="px-3 py-1 text-xs border border-primary/30 text-primary bg-primary/5">
                Performance Obsessed
              </span>
            </div>
          </div>

          {/* Terminal Window */}
          <div
            ref={terminalRef}
            className="about-animate opacity-0 bg-card border border-border rounded-sm overflow-hidden"
          >
            {/* Terminal Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-muted border-b border-border">
              <div className="w-3 h-3 rounded-full bg-destructive/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-primary/80" />
              <span className="ml-3 text-xs text-muted-foreground">
                hema@nexgen:~
              </span>
            </div>

            {/* Terminal Content */}
            <div className="p-4 font-mono text-sm space-y-3">
              {aboutPoints.map((point, index) => (
                <div key={index} className="terminal-line opacity-0">
                  <span className="text-primary">$ </span>
                  <span className="text-secondary">cat</span>
                  <span className="text-muted-foreground"> ./</span>
                  <span className="text-foreground">{point.command}</span>
                  <div className="pl-4 mt-1 text-muted-foreground">
                    → {point.output}
                  </div>
                </div>
              ))}
              <div className="terminal-line opacity-0 flex items-center">
                <span className="text-primary">$ </span>
                <span className="terminal-cursor" />
              </div>
            </div>
          </div>
        </div>

        {/* Location Map Placeholder */}
        <div className="about-animate opacity-0 mt-12 p-6 border border-border rounded-sm bg-card/50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-sm bg-primary/10 border border-primary/30 flex items-center justify-center">
              <span className="text-primary text-xl">📍</span>
            </div>
            <div>
              <p className="text-foreground font-semibold">Nellore, Andhra Pradesh</p>
              <p className="text-muted-foreground text-sm">India • IST (UTC+5:30)</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-primary font-mono text-sm">STATUS: ONLINE</p>
              <p className="text-muted-foreground text-xs">Response time: &lt;24h</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
