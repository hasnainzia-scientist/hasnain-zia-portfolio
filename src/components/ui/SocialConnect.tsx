import { Github, Linkedin, Trophy, Mail, ArrowUpRight } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface SocialConnectProps {
  className?: string;
  variant?: 'simple' | 'card' | 'footer' | 'hero';
  label?: string;
}

const socialLinks = [
  { 
    icon: Github, 
    href: "https://github.com/hasnainzia-scientist", 
    label: "GitHub",
    color: "hover:text-foreground hover:bg-card hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
  },
  { 
    icon: Linkedin, 
    href: "https://www.linkedin.com/in/hasnainzia-diginain/", 
    label: "LinkedIn",
    color: "hover:text-primary-foreground hover:bg-primary hover:shadow-[0_0_15px_hsl(var(--primary)/0.3)]"
  },
  { 
    icon: Trophy, 
    href: "https://www.kaggle.com/hasnainzia07", 
    label: "Kaggle",
    color: "hover:text-accent-foreground hover:bg-accent hover:shadow-[0_0_15px_hsl(var(--accent)/0.3)]"
  },
  { 
    icon: Mail, 
    href: "mailto:bc240404113hzi@vu.edu.pk", 
    label: "Email",
    color: "hover:text-primary-foreground hover:bg-primary hover:shadow-[0_0_15px_hsl(var(--primary)/0.3)]"
  }
];

export function SocialConnect({ className, variant = 'simple', label = "Follow my journey & connect" }: SocialConnectProps) {
  if (variant === 'hero') {
    return (
      <div className={cn("flex flex-col items-center gap-5 pt-10", className)}>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <p className="type-small-10 uppercase tracking-[0.3em] text-muted-foreground">{label}</p>
        </div>
        <div className="flex items-center justify-center gap-3 p-3 glass-card shadow-2xl">
          {socialLinks.map((social, i) => (
            <motion.a 
              key={i}
              href={social.href} 
              target="_blank" 
              rel="noreferrer" 
              aria-label={`${social.label} Profile`}
              className={cn(
                "flex items-center gap-2 px-5 py-3 rounded-2xl text-muted-foreground hover:text-primary transition-all duration-300 group",
                social.color
              )}
              title={social.label}
              whileHover={{ y: -5, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="type-small-body hidden sm:inline">{social.label}</span>
            </motion.a>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div 
        className={cn(
          "p-8 glass-card flex flex-col md:flex-row items-center justify-between gap-8 hover:border-primary/30 transition-all duration-500 group relative overflow-hidden",
          className
        )}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none group-hover:bg-primary/10 transition-colors duration-500" />
        
        <div className="flex flex-col gap-2 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="type-small-10 text-primary uppercase tracking-widest">Let's Connect</span>
          </div>
          <p className="type-large-body text-foreground">{label}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 relative z-10">
          {socialLinks.map((social, i) => (
            <motion.a 
              key={i}
              href={social.href} 
              target="_blank" 
              rel="noreferrer" 
              aria-label={`${social.label} Profile`}
              className={cn(
                "w-12 h-12 rounded-2xl bg-background border border-border flex items-center justify-center text-muted-foreground transition-all duration-300",
                social.color
              )}
              title={social.label}
              whileHover={{ y: -5, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <social.icon className="w-5 h-5" />
            </motion.a>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={cn("flex flex-col gap-4 w-full", className)}>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <p className="type-small-body text-foreground">{label}</p>
        </div>
        <div className="flex items-center gap-3">
          {socialLinks.map((social, i) => (
            <motion.a 
              key={i}
              href={social.href} 
              target="_blank" 
              rel="noreferrer" 
              aria-label={`${social.label} Profile`}
              className={cn(
                "w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-muted-foreground transition-all duration-300",
                social.color
              )}
              title={social.label}
              whileHover={{ y: -3, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <social.icon className="w-4 h-4" />
            </motion.a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("pt-6 mt-2 border-t border-border/30", className)}>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <p className="type-small-10 text-muted-foreground uppercase tracking-widest">{label}</p>
      </div>
      <div className="flex items-center gap-4">
        {socialLinks.map((social, i) => (
          <motion.a 
            key={i}
            href={social.href} 
            target="_blank" 
            rel="noreferrer" 
            aria-label={`${social.label} Profile`}
            className={cn(
              "w-12 h-12 rounded-xl bg-muted border border-border flex items-center justify-center text-muted-foreground transition-all duration-300",
              social.color
            )}
            title={social.label}
            whileHover={{ y: -5, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <social.icon className="w-5 h-5" />
          </motion.a>
        ))}
      </div>
    </div>
  );
}
