import { useState, useEffect } from 'react';
import { ComingSoon } from './ui/ComingSoon';
import SEO from './SEO';

interface ProjectsProps {
  isPreview?: boolean;
}

export default function Projects({ isPreview = false }: ProjectsProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <SEO 
        title={isPreview ? 'Home' : 'Projects'} 
        description="Explore the projects, prototypes, and experiments built by Hasnain Zia in Data Science and AI." 
        keywords="Projects, Data Science, AI, Hasnain Zia, Portfolio"
        canonical={isPreview ? "https://hasnainzia.com" : "https://hasnainzia.com/projects"}
      />
      
      {isLoading ? (
        <div className="min-h-screen pt-32 pb-12 flex flex-col items-center justify-center px-4">
          <div className="w-full max-w-4xl space-y-8 animate-pulse">
            <div className="space-y-4 text-center flex flex-col items-center">
              <div className="h-10 w-64 bg-muted rounded-md dark:bg-muted/50"></div>
              <div className="h-5 w-96 max-w-full bg-muted rounded-md dark:bg-muted/50"></div>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12 w-full">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-64 bg-muted/70 rounded-2xl border border-border/50 dark:bg-muted/30"></div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <ComingSoon 
          title="Project Lab" 
          subtitle="Where I apply what I learn. A mix of prototypes, ongoing experiments, and planned builds." 
        />
      )}
    </>
  );
}
