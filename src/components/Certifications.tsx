import { useRef } from 'react';
import { Award, ExternalLink, Calendar, Building2 } from 'lucide-react';
import { Section } from './ui/Section';
import { motion, useInView } from 'motion/react';

const certifications = [
  {
    title: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google',
    date: 'November 10, 2025',
    url: 'https://coursera.org/verify/N4CSO07J101X',
    color: 'text-primary',
    bg: 'bg-primary/10',
    border: 'border-primary/20'
  },
  {
    title: 'Data Analytics Foundations',
    issuer: 'DeepLearning.AI',
    date: 'May 8, 2025',
    url: 'https://coursera.org/verify/1E8WR7BX1KIO',
    color: 'text-secondary',
    bg: 'bg-secondary/10',
    border: 'border-secondary/20'
  },
  {
    title: 'Preparing Data for Analysis with Microsoft Excel',
    issuer: 'Microsoft',
    date: 'May 3, 2025',
    url: 'https://coursera.org/verify/Y2TA1OIZ6JL8',
    color: 'text-accent',
    bg: 'bg-accent/10',
    border: 'border-accent/20'
  }
];

export default function Certifications({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div ref={containerRef}>
      <Section
        id="certifications"
        title="Certifications"
        subtitle="Professional credentials and verified achievements in Data Science and Analytics."
        className={`relative ${className || ''}`}
      >
        <motion.div 
          className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="p-6 glass-card hover:border-primary/50 transition-all group flex flex-col h-full"
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`p-3 rounded-2xl ${cert.bg} ${cert.color} group-hover:scale-110 transition-transform`}>
                  <Award className="w-6 h-6" />
                </div>
                <a 
                  href={cert.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-primary transition-colors"
                  aria-label={`Verify ${cert.title} certification`}
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
              
              <h3 className="type-h3-20 text-foreground mb-4 flex-grow">
                {cert.title}
              </h3>
              
              <div className="space-y-3 mt-auto pt-4 border-t border-border/50">
                <div className="flex items-center gap-2 type-small-body text-muted-foreground">
                  <Building2 className="w-4 h-4" />
                  <span className="font-medium text-foreground/80">Authorized by:</span> {cert.issuer}
                </div>
                <div className="flex items-center gap-2 type-small-body text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span className="font-medium text-foreground/80">Completed:</span> {cert.date}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>
    </div>
  );
}
