import React, { useState, useRef, useEffect } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, Github, Linkedin, Trophy, Terminal as TerminalIcon, Cpu, Globe, Zap, ShieldCheck } from 'lucide-react';
import { Section } from './ui/Section';
import { SocialConnect } from './ui/SocialConnect';
import { cn } from '../lib/utils';
import { motion, useInView } from 'motion/react';
import SEO from './SEO';

interface ContactProps {
  isPreview?: boolean;
}

export default function Contact({ isPreview = false }: ContactProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const subject = formData.get('subject') as string;
    
    const isFeedback = subject === 'Feedback / Suggestion' || subject === 'Bug Report';
    const endpoint = isFeedback ? '/api/feedback' : '/api/contact';
    
    const data = isFeedback ? {
      type: subject,
      message: formData.get('message'),
      email: formData.get('email'),
    } : {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: subject,
      message: formData.get('message'),
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }
      
      setIsSubmitted(true);
      (e.target as HTMLFormElement).reset();
      
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (err) {
      setError('Failed to send message. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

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

  const infoVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.3 } }
  };

  const formVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.4 } }
  };

  return (
    <div ref={containerRef} className="relative overflow-hidden bg-background">
      {!isPreview && (
        <SEO 
          title="Contact" 
          description="Get in touch with Hasnain Zia for collaborations, projects, or just to say hi."
          canonical="https://hasnainzia.com/contact"
        />
      )}
      {/* Technical Grid Background */}
      <motion.div 
        animate={{ backgroundPosition: ['0px 0px', '40px 40px'] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none"
        style={{ 
          backgroundImage: 'radial-gradient(circle, var(--primary) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Floating Data Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="absolute w-1 h-1 bg-primary/20 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <Section
        id="contact"
        title="Contact Me"
        subtitle={isPreview ? "Have a question or want to collaborate? Let's connect." : "I'm currently open to new opportunities, internships, and collaborations. Let's build something intelligent."}
        className="relative z-10"
        isMain={!isPreview}
      >
        <div className="max-w-7xl mx-auto">
          {/* Dashboard Header Stats */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="contact-header grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          >
            {[
              { label: 'Current Time', value: currentTime, icon: Zap, color: 'text-primary' },
              { label: 'Location', value: 'Pakistan / Remote', icon: Globe, color: 'text-primary' },
              { label: 'Availability', value: 'Available', icon: Cpu, color: 'text-accent' },
              { label: 'Secure Link', value: 'Verified', icon: ShieldCheck, color: 'text-primary' },
            ].map((stat, i) => (
              <motion.div key={i} variants={itemVariants} className="p-4 glass-card flex flex-col gap-2 group hover:bg-muted/50 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-muted-foreground">{stat.label}</span>
                  <stat.icon className={cn("w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity", stat.color)} />
                </div>
                <span className="text-sm font-sans font-bold text-foreground">{stat.value}</span>
              </motion.div>
            ))}
          </motion.div>

          <div className={`grid ${isPreview ? 'lg:grid-cols-1' : 'lg:grid-cols-2'} gap-8 lg:gap-16`}>
            {/* Left Column: Info & Branding */}
            <motion.div 
              variants={infoVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-col gap-8"
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/40 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                <div className="relative p-8 md:p-12 glass-card overflow-hidden">
                  <div className="absolute top-0 right-0 p-6">
                    <TerminalIcon className="w-8 h-8 text-primary/10 animate-pulse" />
                  </div>
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-[2px] bg-primary" />
                    <span className="type-small-10 uppercase text-primary">Get in Touch</span>
                  </div>
                  <h3 className="type-large-title mb-6 text-foreground">
                    LET'S <br />
                    <span className="brand-gradient-text">CONNECT.</span>
                  </h3>
                  <p className="type-large-body text-muted-foreground max-w-md">
                    Whether you have a question, a project proposal, or feedback on this experience, my inbox is always open. Let's bridge the gap between data, user needs, and business decisions.
                  </p>
                </div>
              </div>

              {/* Contact Cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                <a 
                  href="mailto:bc240404113hzi@vu.edu.pk"
                  className="flex items-center gap-4 p-6 glass-card hover:bg-muted/50 hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-[0_0_15px_hsl(var(--primary)/0.1)]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="type-small-10 uppercase text-muted-foreground mb-0.5">Email Address</p>
                    <p className="type-small-body font-bold text-foreground truncate group-hover:text-primary transition-colors">bc240404113hzi@vu.edu.pk</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-6 glass-card group">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="type-small-10 uppercase text-muted-foreground mb-0.5">Location</p>
                    <p className="type-small-body font-bold text-foreground">Pakistan / Remote</p>
                  </div>
                </div>
              </div>

              {/* Social Connect */}
              <SocialConnect variant="card" label="Social Profiles" />
            </motion.div>

            {/* Right Column: Form */}
            {!isPreview && (
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/5 rounded-[3rem] blur-3xl pointer-events-none" />
                <motion.form
                  variants={formVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  className="relative flex flex-col gap-6 p-8 md:p-12 glass-card shadow-2xl"
                  onSubmit={handleSubmit}
                >
                  {/* Form Header */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <h3 className="type-h3-20 text-foreground">Send a Message</h3>
                      </div>
                      <p className="type-small-10 uppercase text-muted-foreground">Fill out the form below to get in touch.</p>
                    </div>
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-destructive/30 border border-destructive/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-accent/30 border border-accent/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-primary/30 border border-primary/50" />
                    </div>
                  </div>

                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, backdropFilter: 'blur(0px)' }}
                      animate={{ opacity: 1, scale: 1, backdropFilter: 'blur(12px)' }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="absolute inset-0 z-20 bg-background/90 backdrop-blur-2xl flex flex-col items-center justify-center text-center p-8 rounded-[2.5rem]"
                    >
                      <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-8 animate-bounce shadow-[0_0_30px_hsl(var(--primary)/0.2)]">
                        <CheckCircle2 className="w-12 h-12" />
                      </div>
                      <h3 className="type-h2 text-foreground mb-4">Message Sent</h3>
                      <p className="type-large-body text-muted-foreground max-w-xs">Thank you for reaching out. I'll get back to you as soon as possible.</p>
                      <button 
                        onClick={() => setIsSubmitted(false)}
                        className="mt-10 px-6 py-2 rounded-full border border-primary/30 type-small-10 uppercase text-primary hover:bg-primary/10 transition-all"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="type-small-10 uppercase text-muted-foreground ml-1">Your Name</label>
                      <div className="relative">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          placeholder="John Doe"
                          className="w-full px-5 py-4 rounded-xl bg-muted/50 border border-border/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground type-small-body placeholder:text-muted-foreground/40"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="type-small-10 uppercase text-muted-foreground ml-1">Your Email</label>
                      <div className="relative">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          placeholder="john@example.com"
                          className="w-full px-5 py-4 rounded-xl bg-muted/50 border border-border/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground type-small-body placeholder:text-muted-foreground/40"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="subject" className="type-small-10 uppercase text-muted-foreground ml-1">Subject</label>
                    <div className="relative">
                      <select
                        id="subject"
                        name="subject"
                        required
                        defaultValue=""
                        className="w-full px-5 py-4 rounded-xl bg-muted/50 border border-border/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground type-small-body appearance-none"
                      >
                        <option value="" disabled className="text-muted-foreground">Select Subject / Feedback Type</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Project Proposal">Project Proposal</option>
                        <option value="Feedback / Suggestion">Feedback / Suggestion</option>
                        <option value="Bug Report">Bug Report</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                        <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="type-small-10 uppercase text-muted-foreground ml-1">Message</label>
                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Enter your message here..."
                        className="w-full px-5 py-4 rounded-xl bg-muted/50 border border-border/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none text-foreground type-small-body placeholder:text-muted-foreground/40"
                      ></textarea>
                    </div>
                  </div>

                  {error && <p className="text-destructive type-small-10 uppercase ml-1">{error}</p>}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative group overflow-hidden inline-flex items-center justify-center gap-3 px-8 py-5 rounded-full bg-primary text-primary-foreground font-bold uppercase tracking-widest type-caption transition-all shadow-[0_0_20px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_30px_hsl(var(--primary)/0.6)] active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none"
                  >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                    <span className="relative z-10">{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    {!isSubmitting && <Send className="w-4 h-4 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                  </button>
                  
                  <div className="flex items-center justify-between mt-2 px-1">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      <span className="type-small-10 uppercase text-muted-foreground">Secure Connection</span>
                    </div>
                    <span className="type-small-10 uppercase text-muted-foreground">Contact Form</span>
                  </div>
                </motion.form>
              </div>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}
