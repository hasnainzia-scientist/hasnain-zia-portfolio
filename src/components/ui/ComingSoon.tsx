import { Construction, Sparkles } from 'lucide-react';
import { Section } from './Section';

interface ComingSoonProps {
  title: string;
  subtitle: string;
}

export function ComingSoon({ title, subtitle }: ComingSoonProps) {
  return (
    <Section
      id="coming-soon"
      title={title}
      subtitle={subtitle}
      className="relative min-h-[70vh] flex flex-col justify-center"
      isMain={true}
    >
      <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none">
        <img 
          src="/images/tech_office_image.jpeg" 
          alt="Modern tech office workspace background" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-background/90 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-2xl mx-auto py-20 px-4">
        <div className="relative mb-8 group">
          <div className="absolute -inset-4 bg-primary/20 rounded-full blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="w-24 h-24 rounded-3xl bg-card border border-border flex items-center justify-center relative z-10 shadow-2xl">
            <Construction className="w-12 h-12 text-primary animate-pulse" />
          </div>
          <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-primary animate-bounce" />
        </div>
        
        <h2 className="type-h2 md:type-large-title text-foreground mb-6">
          Under <span className="brand-gradient-text">Construction</span>
        </h2>
        
        <p className="type-large-body text-muted-foreground max-w-lg mx-auto">
          I'm currently working hard to bring this section to life. Check back soon for exciting updates and new content!
        </p>
        
        <div className="mt-12 flex items-center gap-3 type-small-body text-muted-foreground bg-muted/30 px-6 py-3 rounded-full border border-border/50">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span>Status: Development in Progress</span>
        </div>
      </div>
    </Section>
  );
}
