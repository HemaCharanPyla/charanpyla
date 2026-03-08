import { useState, useEffect, useRef, FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useToast } from '@/hooks/use-toast';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  {
    name: 'Email',
    handle: 'hemacharanpyla@gmail.com',
    href: 'mailto:hemacharanpyla@gmail.com',
    icon: '📧',
  },
  {
    name: 'LinkedIn',
    handle: '/in/HemaCharanPyla',
    href: 'https://linkedin.com/in/HemaCharanPyla',
    icon: '💼',
  },
  {
    name: 'Instagram',
    handle: '@charan07.py',
    href: 'https://instagram.com/charan07.py',
    icon: '📸',
  },
  {
    name: 'GitHub',
    handle: '@HemaCharanPyla',
    href: 'https://github.com/HemaCharanPyla',
    icon: '💻',
  },
];

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current.querySelectorAll('.contact-animate'),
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
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const emailBody = `Hi Hema Charan,

My name is ${formData.name}.

${formData.message}

---
From: ${formData.name}
Email: ${formData.email}`;

    const mailtoLink = `mailto:hemacharanpyla@gmail.com?subject=${encodeURIComponent(formData.subject || 'Contact from Portfolio')}&body=${encodeURIComponent(emailBody)}`;
    
    window.location.href = mailtoLink;

    toast({
      title: 'Email Client Opened!',
      description: 'Complete sending the email in your mail app.',
    });

    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="contact-animate opacity-0 text-center mb-16">
          <h2 className="section-heading text-3xl inline-block">contact --init</h2>
          <p className="text-muted-foreground mt-2">
            {'// Establishing secure connection...'}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="contact-animate opacity-0">
            <div className="bg-card border border-border rounded-sm overflow-hidden">
              {/* Terminal Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-muted border-b border-border">
                <div className="w-3 h-3 rounded-full bg-destructive/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-primary/80" />
                <span className="ml-3 text-xs text-muted-foreground">
                  contact@hema:~
                </span>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    <span className="text-primary">{'>'}</span> Enter your name:
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm text-foreground font-mono text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    <span className="text-primary">{'>'}</span> Enter your email:
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm text-foreground font-mono text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    <span className="text-primary">{'>'}</span> Subject:
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm text-foreground font-mono text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    <span className="text-primary">{'>'}</span> Enter your message:
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm text-foreground font-mono text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                    placeholder="Let's build something amazing together..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-hero-filled"
                >
                  $ send_message
                </button>
              </form>
            </div>
          </div>

          {/* Social Links */}
          <div className="contact-animate opacity-0 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {'// Connect with me'}
              </h3>
              <p className="text-muted-foreground text-sm">
                Feel free to reach out through any of these channels. I'm always
                open to discussing new projects or opportunities.
              </p>
            </div>

            <div className="space-y-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-4 bg-card border border-border rounded-sm hover:border-primary/50 hover:neon-border transition-all duration-300 group"
                >
                  <span className="text-2xl">{link.icon}</span>
                  <div className="flex-1">
                    <p className="text-foreground font-semibold group-hover:text-primary transition-colors">
                      {link.name}
                    </p>
                    <p className="text-sm text-muted-foreground font-mono">
                      {link.handle}
                    </p>
                  </div>
                  <span className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </a>
              ))}
            </div>

            {/* Availability Status */}
            <div className="p-4 bg-primary/5 border border-primary/30 rounded-sm">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                <div>
                  <p className="text-primary font-semibold text-sm">
                    Currently Available
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Open for freelance projects and collaborations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
