import Hero from '../components/Hero';
import About from '../components/About';
import Contact from '../components/Contact';
import { Section } from '../components/ui/Section';
import { ArrowRight, BookOpen, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { motion } from 'motion/react';

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Hasnain Zia",
    "url": "https://hasnainzia.com",
    "jobTitle": "Data Scientist & AI Engineer",
    "alumniOf": "Virtual University of Pakistan",
    "sameAs": [
      "https://github.com/hzurduseries",
      "https://linkedin.com/in/hasnainzia"
    ]
  };

  return (
    <div className="flex flex-col">
      <SEO 
        title="Home" 
        description="Portfolio of Hasnain Zia, a Data Scientist and AI Engineer specializing in Data Engineering and Agentic AI." 
        keywords="Data Scientist, AI Engineer, Hasnain Zia, Portfolio, Machine Learning, Python"
        canonical="https://hasnainzia.com/"
        schema={personSchema}
      />
      <Hero />
      
      <About isPreview />
      
      <Section
        id="in-progress"
        title="Current Focus"
        subtitle="What I'm working on right now."
        className="relative"
      >
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 glass-card flex flex-col items-start gap-6 hover:border-primary/50 transition-colors group"
          >
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="type-heading text-foreground mb-3">Project Lab</h3>
              <p className="type-body text-muted-foreground mb-6">
                Currently focused on completing the Data Science & ML Bootcamp. Real-world projects, data pipelines, and case studies focused on measurable impact and user needs will be showcased here.
              </p>
            </div>
            <Link to="/projects" className="inline-flex items-center gap-2 text-primary type-small-body hover:gap-3 transition-all mt-auto">
              View Project Status <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 glass-card flex flex-col items-start gap-6 hover:border-primary/50 transition-colors group"
          >
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h3 className="type-heading text-foreground mb-3">Logbook</h3>
              <p className="type-body text-muted-foreground mb-6">
                Documenting my learning journey. Articles, tutorials, and insights on Data Science, AI, and programming will be published soon.
              </p>
            </div>
            <Link to="/blog" className="inline-flex items-center gap-2 text-primary type-small-body hover:gap-3 transition-all mt-auto">
              Read Latest Logs <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </Section>
      
      <Contact isPreview />
    </div>
  );
}
