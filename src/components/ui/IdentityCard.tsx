import { Link } from 'react-router-dom';
import { cn } from "../../lib/utils";

interface IdentityCardProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function IdentityCard({ className, size = 'md' }: IdentityCardProps) {
  const avatarSizes = {
    sm: "w-16 h-16",
    md: "w-32 h-32 md:w-40 md:h-40",
    lg: "w-40 h-40 md:w-48 md:h-48",
  };

  const hudSizes = {
    sm: "w-24 h-24",
    md: "w-56 h-56 md:w-64 md:h-64",
    lg: "w-72 h-72 md:w-80 md:h-80",
  };

  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden", hudSizes[size], className)}>
      {/* Technical HUD Rings */}
      <div className="absolute inset-0 border border-primary/30 rounded-full animate-[spin_10s_linear_infinite]" />
      <div className="absolute inset-2 border border-dashed border-primary/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
      <div className="absolute -inset-4 border-t-2 border-l-2 border-primary/40 rounded-full w-8 h-8" />
      <div className="absolute -inset-4 bottom-0 right-0 border-b-2 border-r-2 border-primary/40 rounded-full w-8 h-8 ml-auto mt-auto" />
      
      {/* Monospace Metadata Labels */}
      {size !== 'sm' && (
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span className="type-small-10 text-primary/60 uppercase tracking-widest">Portfolio</span>
        </div>
      )}
      
      {size !== 'sm' && (
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-center">
          <Link to="/about" className="block group/name">
            <h2 className="type-h3-20 md:type-heading uppercase group-hover/name:text-primary transition-colors">
              Hasnain Zia
            </h2>
          </Link>
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="type-small-10 text-muted-foreground uppercase tracking-widest">
              Data Scientist
            </span>
          </div>
        </div>
      )}

      {/* Profile Image Container */}
      <div className={cn(
        "relative rounded-full overflow-hidden border-4 border-background bg-background shadow-2xl z-10",
        avatarSizes[size]
      )}>
        <img 
          src="/images/pphz.jpeg" 
          alt="Hasnain Zia - Data Scientist & AI Engineer" 
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          referrerPolicy="no-referrer"
          fetchPriority="high"
        />
        {/* Scanning Line Animation */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/20 to-transparent h-1/2 w-full animate-[scan_3s_ease-in-out_infinite] pointer-events-none" />
      </div>
    </div>
  );
}

// Add custom animation to tailwind config or global css if needed, 
// but for now we'll use standard tailwind or assume global scan animation exists.

