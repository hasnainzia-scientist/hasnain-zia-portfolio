import { ArrowRight, Terminal, ChevronDown, Github, Linkedin, Trophy } from 'lucide-react';
import { SocialConnect } from './ui/SocialConnect';
import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { IdentityCard } from './ui/IdentityCard';
import { motion, useScroll, useTransform } from 'motion/react';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Data Scientist & AI Engineer';
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let charIndex = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, charIndex));
      charIndex++;
      if (charIndex > fullText.length) {
        clearInterval(timer);
      }
    }, 40);
    return () => clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["-10%", "30%"]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <section id="hero" ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start text-left gap-8 max-w-2xl w-full lg:w-1/2"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary type-small-body backdrop-blur-md">
            <Terminal className="w-4 h-4" />
            <span>{typedText}</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="type-h2 md:type-large-title text-foreground">
            I Craft <br className="hidden md:block" />
            <span className="brand-gradient-text">Data Science & AI Solutions</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="type-body md:type-large-body text-muted-foreground max-w-xl mt-4">
            Hi! I am Hasnain Zia, a Computer Science student at the Virtual University of Pakistan. I build intelligent, user-centric AI systems designed to solve real-world problems and drive measurable business impact.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-start gap-4 pt-8">
            <a
              href="https://github.com/hasnainzia-scientist"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground type-link font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_30px_hsl(var(--primary)/0.6)] overflow-hidden group"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10">View GitHub</span>
            </a>
            <Link
              to="/learning"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-card/50 backdrop-blur-md border border-white/10 text-foreground type-link font-bold hover:bg-white/5 transition-all hover:scale-105 active:scale-95"
            >
              Learning Dashboard
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <SocialConnect variant="hero" label="Connect With Me" />
          </motion.div>
        </motion.div>

        {/* Right side content */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="w-full lg:w-1/2 relative flex flex-col items-center justify-center gap-8"
        >
          
          {/* Image */}
          <div className="w-full max-w-lg">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-background">
              <img 
                src="/images/tech_office_image.jpeg" 
                alt="Data Science & AI Solutions" 
                className="w-full h-auto object-cover aspect-video"
                referrerPolicy="no-referrer"
                fetchPriority="high"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent mix-blend-overlay" />
              <div className="absolute inset-0 bg-background/20 backdrop-blur-[1px]" />
            </div>
          </div>

          <div className="relative w-full max-w-lg aspect-square overflow-hidden">
            {/* Abstract Data Visualization / UI Mockup Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl animate-pulse" />
            
            {/* Floating Chart Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-0 w-32 h-32 glass-card rounded-2xl p-4 flex flex-col justify-between"
            >
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-primary" />
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="w-1/2 h-full bg-primary" />
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="w-5/6 h-full bg-primary" />
              </div>
              <span className="type-caption text-muted-foreground mt-2">Model Accuracy</span>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-10 right-0 w-40 h-24 glass-card rounded-2xl p-4 flex items-end justify-between gap-2"
            >
              <div className="w-full bg-primary/40 rounded-t-sm h-1/3" />
              <div className="w-full bg-primary/60 rounded-t-sm h-2/3" />
              <div className="w-full bg-primary rounded-t-sm h-full" />
              <div className="w-full bg-primary/80 rounded-t-sm h-4/5" />
            </motion.div>

            {/* Main Identity Card */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <IdentityCard size="lg" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
      >
        <span className="type-small-body text-muted-foreground">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
