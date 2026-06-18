import { Target, Lightbulb, Rocket, BookOpen, Github, Linkedin, Trophy, Database, Brain, Wrench, Sparkles } from 'lucide-react';
import { Section } from './ui/Section';
import { SocialConnect } from './ui/SocialConnect';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import SEO from './SEO';

const highlights = [
  {
    icon: Rocket,
    title: 'The Journey',
    description: 'Transitioning from Excel and basic tools to full-stack Data Science and AI engineering.',
  },
  {
    icon: Target,
    title: 'The Goal',
    description: 'To build intelligent, user-centric systems that solve real business problems by combining Data Science with autonomous AI agents.',
  },
  {
    icon: Lightbulb,
    title: 'The Mindset',
    description: 'Highly ambitious, fast-learning, and driven by curiosity. I embrace challenges and learn in public.',
  },
  {
    icon: BookOpen,
    title: 'The Philosophy',
    description: 'Consistency over intensity. Documenting every step of the learning process to build credibility.',
  },
];

const skillCategories = [
  {
    title: 'Data Analytics & Processing',
    icon: Database,
    color: 'text-primary',
    skills: [
      { name: 'Microsoft Excel', status: 'comfortable' },
      { name: 'Data Cleaning & Prep', status: 'comfortable' },
      { name: 'SQL Fundamentals', status: 'learning' },
      { name: 'Pandas', status: 'learning' },
    ],
  },
  {
    title: 'AI & Prompt Engineering',
    icon: Sparkles,
    color: 'text-accent',
    skills: [
      { name: 'Prompt Engineering', status: 'comfortable' },
      { name: 'ChatGPT / Claude', status: 'comfortable' },
      { name: 'LangChain Basics', status: 'learning' },
      { name: 'AI Agents Concepts', status: 'learning' },
    ],
  },
  {
    title: 'Programming & Tools',
    icon: Wrench,
    color: 'text-primary',
    skills: [
      { name: 'Python Fundamentals', status: 'learning' },
      { name: 'SQLite', status: 'learning' },
      { name: 'VS Code', status: 'comfortable' },
      { name: 'Jupyter Notebooks', status: 'learning' },
    ],
  },
  {
    title: 'Concepts & Methodologies',
    icon: Brain,
    color: 'text-secondary',
    skills: [
      { name: 'Data Visualization', status: 'comfortable' },
      { name: 'Data Storytelling', status: 'learning' },
      { name: 'User-Centric Problem Solving', status: 'learning' },
      { name: 'Machine Learning Awareness', status: 'learning' },
    ],
  },
];

interface AboutProps {
  isPreview?: boolean;
}

export default function About({ isPreview = false }: AboutProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const skillsRef = useRef<HTMLDivElement>(null);
  const isSkillsInView = useInView(skillsRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const imageVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const contentVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } }
  };

  return (
    <div ref={containerRef}>
      {!isPreview && (
        <SEO 
          title="About" 
          description="Learn about Hasnain Zia, a Computer Science student on a mission to make a name in Data Science and AI."
          canonical="https://hasnainzia.com/about"
        />
      )}
      <Section
        id="about"
        title="The Origin Story"
        subtitle="Honest beginnings, ambitious goals, and a relentless drive to learn."
        className="relative"
        isMain={!isPreview}
      >
        <div className="relative z-10 grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start mt-8">
          {/* Image Column */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden bg-background border border-border/50 aspect-[4/5] group">
              <img 
                src="/images/pphz.jpeg" 
                alt="Hasnain Zia - Data Scientist & AI Engineer Profile" 
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary type-caption font-medium mb-4 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Day One
                </div>
                <h2 className="type-h3 md:type-large-title-32 text-foreground mb-2">
                  "A <span className="text-primary">journey</span> of a thousand miles begins with a <span className="text-primary">single step</span> (line of code)." <br />
                  <span className="type-large-body opacity-80">— Lao Tzu</span>
                </h2>
              </div>
            </div>
            
            {/* Minimalist decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary/20 rounded-tl-3xl -z-10" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary/20 rounded-br-3xl -z-10" />
          </motion.div>

          {/* Content Column */}
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-col gap-8 lg:pt-4"
          >
            <div>
              <h3 className="type-h2 md:type-large-title text-foreground mb-10">
                Embracing the <br />
                <span className="brand-gradient-text">
                  Beginner's Mind.
                </span>
              </h3>
              
              <div className="space-y-6 text-muted-foreground type-body md:type-large-body">
                <p>
                  Hi! I am <Link to="/about" className="text-foreground hover:text-primary transition-colors font-semibold">Hasnain Zia</Link>, a Computer Science student at the Virtual University of Pakistan. I'm on a mission to build technology that matters. While doing my bachelor's, I am enrolled in various online AI and Data Science courses, focusing on the intersection of data, user needs, and business strategy.
                </p>
                <p>
                  I believe in learning together. This portfolio is not just a showcase of finished products; it’s a living document of my struggle, growth, and breakthroughs.
                </p>
              </div>

            <SocialConnect variant="card" label="Follow my journey & connect with me:" />
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4"
          >
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="p-6 glass-card hover:border-primary/40 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="type-large-body text-foreground mb-2">{item.title}</h4>
                  <p className="type-small-body text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </Section>

      {!isPreview && (
        <Section
          id="skills"
          title="Skill Arsenal"
          subtitle="My current technical stack and areas of active learning through the Complete Data Science & AI Bootcamp."
          className="relative"
        >
          <motion.div 
            ref={skillsRef}
            variants={containerVariants}
            initial="hidden"
            animate={isSkillsInView ? "visible" : "hidden"}
            className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-8 glass-card hover:border-primary/50 transition-all group"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-12 h-12 rounded-2xl bg-muted border border-border/50 flex items-center justify-center group-hover:scale-110 transition-transform ${category.color}`}>
                    <category.icon className="w-6 h-6" />
                  </div>
                  <h3 className="type-heading text-foreground">
                    {category.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, i) => (
                    <div 
                      key={i} 
                      className="flex items-center gap-2 px-4 py-2 bg-muted rounded-full border border-border/50 hover:border-primary/30 transition-all group/skill"
                    >
                      <span className="type-small-body-14 text-foreground">{skill.name}</span>
                      <span className={`type-small-10 px-2 py-0.5 rounded-full ${
                        skill.status === 'comfortable' 
                          ? 'bg-accent/10 text-accent border border-accent/20' 
                          : 'bg-primary/10 text-primary border border-primary/20'
                      }`}>
                        {skill.status === 'comfortable' ? 'Comfortable' : 'Learning'}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Section>
      )}
    </div>
  );
}
