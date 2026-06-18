import { ReactNode, useRef } from 'react';
import { cn } from '../../lib/utils';
import { motion, useInView } from 'motion/react';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  isMain?: boolean;
}

export function Section({
  id,
  title,
  subtitle,
  children,
  className = '',
  containerClassName = '',
  isMain = false,
  ...props
}: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.6, 
        staggerChildren: 0.2
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className={cn(
        "py-24",
        "bg-background",
        className
      )}
      {...props}
    >
      <div className={`container mx-auto px-6 md:px-12 ${containerClassName}`}>
        {(title || subtitle) && (
          <motion.div 
            className="text-center max-w-3xl mx-auto mb-16"
            variants={headerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {title && (
              isMain ? (
                <motion.h1 variants={itemVariants} className="type-h3 md:type-large-title mb-6">
                  {title}
                </motion.h1>
              ) : (
                <motion.h2 variants={itemVariants} className="type-h3 md:type-large-title mb-6">
                  {title}
                </motion.h2>
              )
            )}
            {subtitle && (
              <motion.p variants={itemVariants} className="type-large-body text-muted-foreground">
                {subtitle}
              </motion.p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
