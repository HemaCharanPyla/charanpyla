const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="text-primary font-bold text-lg neon-glow-subtle">
            {'<HC />'}
          </div>

          {/* Copyright */}
          <p className="text-muted-foreground text-sm font-mono text-center">
            {'// '} © {currentYear} Hema Charan Pyla. All rights reserved.
          </p>

          {/* Status */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            System Status: Online
          </div>
        </div>

        {/* ASCII Art */}
        <div className="mt-8 text-center">
          <pre className="text-primary/30 text-[8px] sm:text-xs font-mono leading-tight hidden sm:block">
{`
 _   _                        ____ _                          
| | | | ___ _ __ ___   __ _  / ___| |__   __ _ _ __ __ _ _ __  
| |_| |/ _ \\ '_ \` _ \\ / _\` || |   | '_ \\ / _\` | '__/ _\` | '_ \\ 
|  _  |  __/ | | | | | (_| || |___| | | | (_| | | | (_| | | | |
|_| |_|\\___|_| |_| |_|\\__,_| \\____|_| |_|\\__,_|_|  \\__,_|_| |_|
`}
          </pre>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
