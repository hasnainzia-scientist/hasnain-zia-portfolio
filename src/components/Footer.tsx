import { Github, Linkedin, Mail, Twitter, MapPin, ArrowUpRight, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from './ui/Logo';
import { SocialConnect } from './ui/SocialConnect';
import { NewsletterSubscription } from './ui/NewsletterSubscription';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background pt-20 pb-10 overflow-hidden border-t border-border">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col items-start gap-6 lg:col-span-2">
            <Logo />
            <p className="type-small-body text-muted-foreground max-w-xs">
              Computer Science student at VU Pakistan. On a mission to make a name in Data Science and AI. Learning together and building intelligent systems.
            </p>
            <SocialConnect variant="footer" label="Follow my journey" />
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="type-large-body text-foreground mb-2">Navigation</h4>
            <Link to="/" className="type-small-body text-muted-foreground hover:text-primary transition-colors w-fit flex items-center gap-1 group">
              Home <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
            </Link>
            <Link to="/about" className="type-small-body text-muted-foreground hover:text-primary transition-colors w-fit flex items-center gap-1 group">
              About <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
            </Link>
            <Link to="/projects" className="type-small-body text-muted-foreground hover:text-primary transition-colors w-fit flex items-center gap-1 group">
              Projects <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
            </Link>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-4">
            <h4 className="type-large-body text-foreground mb-2">Resources</h4>
            <Link to="/learning" className="type-small-body text-muted-foreground hover:text-primary transition-colors w-fit flex items-center gap-1 group">
              Learning Dashboard <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
            </Link>
            <Link to="/blog" className="type-small-body text-muted-foreground hover:text-primary transition-colors w-fit flex items-center gap-1 group">
              Blog & Articles <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
            </Link>
            <Link to="/testimonials" className="type-small-body text-muted-foreground hover:text-primary transition-colors w-fit flex items-center gap-1 group">
              Testimonials <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
            </Link>
          </div>

          {/* Newsletter Subscription */}
          <div className="flex flex-col gap-4 lg:col-span-1">
            <NewsletterSubscription />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border/50">
          <p className="type-small-body text-muted-foreground">
            &copy; {currentYear} <Link to="/about" className="hover:text-primary transition-colors">Hasnain Zia</Link>. All rights reserved.
          </p>
          <p className="type-small-body text-muted-foreground flex items-center gap-1">
            Built with <span className="text-primary animate-pulse">♥</span> and lots of tea.
          </p>
        </div>
      </div>
    </footer>
  );
}
