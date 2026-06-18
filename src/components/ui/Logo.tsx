import { Link } from 'react-router-dom';
import { cn } from "../../lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3 group", className)}>
      <Link to="/" className="relative w-10 h-10 flex items-center justify-center shrink-0 rounded-full overflow-hidden border border-border group-hover:border-primary/50 transition-colors duration-300">
        <img 
          src="/images/pphz.jpeg" 
          alt="Hasnain Zia - Profile Logo" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
          fetchPriority="high"
        />
      </Link>
      <Link to="/about" className="type-large-body hidden sm:inline-block hover:text-primary transition-colors">
        Hasnain Zia
      </Link>
    </div>
  );
}
