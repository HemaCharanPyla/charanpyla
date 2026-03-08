import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import profileImage from '@/assets/profile.jpeg';

const bootSequence = [
  '> Initializing system...',
  '> Loading neural networks...',
  '> Connecting to matrix...',
  '> Access granted.',
  '> Welcome, User.',
];

const roles = [
  'Web Developer',
  'Founder at Nex Gen Solutions',
  'React Specialist',
  'Frontend Engineer',
];

const Hero = () => {
  const [bootLines, setBootLines] = useState<string[]>([]);
  const [showContent, setShowContent] = useState(false);
  const [currentRole, setCurrentRole] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  // Boot sequence animation
  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < bootSequence.length) {
        setBootLines((prev) => [...prev, bootSequence[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowContent(true), 500);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  // Typewriter effect for roles
  useEffect(() => {
    if (!showContent) return;

    const role = roles[roleIndex];
    let charIndex = 0;

    if (isTyping) {
      const typingInterval = setInterval(() => {
        if (charIndex <= role.length) {
          setCurrentRole(role.slice(0, charIndex));
          charIndex++;
        } else {
          clearInterval(typingInterval);
          setTimeout(() => setIsTyping(false), 2000);
        }
      }, 80);

      return () => clearInterval(typingInterval);
    } else {
      const deletingInterval = setInterval(() => {
        if (charIndex > 0) {
          charIndex--;
          setCurrentRole(role.slice(0, charIndex));
        } else {
          clearInterval(deletingInterval);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setIsTyping(true);
        }
      }, 40);

      return () => clearInterval(deletingInterval);
    }
  }, [showContent, roleIndex, isTyping]);

  // GSAP animations
  useEffect(() => {
    if (showContent && heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelectorAll('.hero-animate'),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
        }
      );

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, scale: 0.8, rotate: -5 },
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 1,
            ease: 'power3.out',
            delay: 0.3,
          }
        );
      }
    }
  }, [showContent]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
      ref={heroRef}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Boot Sequence */}
        {!showContent && (
          <div className="font-mono text-sm text-primary space-y-2">
            {bootLines.map((line, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {line}
                {index === bootLines.length - 1 && (
                  <span className="terminal-cursor" />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Main Content */}
        {showContent && (
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              <div className="hero-animate space-y-2 opacity-0">
                <p className="text-muted-foreground text-sm tracking-widest uppercase">
                  {'// System Online'}
                </p>
                <h1
                  className="glitch text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground"
                  data-text="Hema Charan Pyla"
                >
                  <span className="text-gradient">Hema Charan</span>
                  <br />
                  <span className="text-foreground">Pyla</span>
                </h1>
              </div>

              <div className="hero-animate opacity-0 h-8">
                <p className="text-xl text-primary">
                  {currentRole}
                  <span className="terminal-cursor" />
                </p>
              </div>

              <p className="hero-animate opacity-0 text-muted-foreground max-w-md leading-relaxed">
                Building digital experiences that merge innovation with elegance.
                Transforming ideas into reality, one line of code at a time.
              </p>

              <div className="hero-animate opacity-0 flex flex-wrap gap-4 pt-4">
                <a
                  href="#projects"
                  className="btn-hero-filled"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="btn-hero"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Contact Me
                </a>
              </div>

              {/* Quick Stats */}
              <div className="hero-animate opacity-0 flex gap-8 pt-6 border-t border-border/50">
                <div>
                  <p className="text-2xl font-bold text-primary">3+</p>
                  <p className="text-xs text-muted-foreground">Years Experience</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">50+</p>
                  <p className="text-xs text-muted-foreground">Projects</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">∞</p>
                  <p className="text-xs text-muted-foreground">Coffee Cups</p>
                </div>
              </div>
            </div>

            {/* Profile Image */}
            <div
              ref={imageRef}
              className="relative opacity-0 flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 blur-2xl rounded-full" />
                
                {/* Image container */}
                <div className="relative w-72 h-96 sm:w-80 sm:h-[28rem] rounded-sm overflow-hidden border border-primary/30 neon-border">
                  <img
                    src={profileImage}
                    alt="Hema Charan Pyla"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Scanline overlay */}
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-primary/5 to-transparent animate-scan-line" />
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-2 -left-2 w-8 h-8 border-l-2 border-t-2 border-primary" />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 border-r-2 border-b-2 border-primary" />
                
                {/* Status badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-background border border-primary/50 text-primary text-xs">
                  <span className="inline-block w-2 h-2 bg-primary rounded-full mr-2 animate-pulse" />
                  Available for hire
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      {showContent && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs tracking-widest">SCROLL</span>
            <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent" />
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
