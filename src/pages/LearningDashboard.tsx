import { useState, useRef, useEffect } from 'react';
import { Section } from '../components/ui/Section';
import Certifications from '../components/Certifications';
import { learningRoadmap } from '../data/learningRoadmap';
import { CheckCircle2, Circle, Clock, BookOpen, Calendar, ChevronDown, ChevronUp, Flame, Code, Target } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import SEO from '../components/SEO';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  Legend
} from 'recharts';

const learningProgressData = [
  { name: 'Mon', hours: 2 },
  { name: 'Tue', hours: 3.5 },
  { name: 'Wed', hours: 4 },
  { name: 'Thu', hours: 1.5 },
  { name: 'Fri', hours: 5 },
  { name: 'Sat', hours: 6 },
  { name: 'Sun', hours: 3 },
];

const projectCompletionData = [
  { name: 'Jan', completed: 2, ongoing: 1 },
  { name: 'Feb', completed: 4, ongoing: 2 },
  { name: 'Mar', completed: 3, ongoing: 1 },
  { name: 'Apr', completed: 6, ongoing: 3 },
  { name: 'May', completed: 5, ongoing: 2 },
  { name: 'Jun', completed: 8, ongoing: 1 },
];

export default function LearningDashboard() {
  const [showAllUpcoming, setShowAllUpcoming] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const isTimelineInView = useInView(timelineRef, { once: true, margin: "-100px" });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const completedOrInProgress = learningRoadmap.filter(e => e.progress !== 'upcoming');
  const upcoming = learningRoadmap.filter(e => e.progress === 'upcoming');
  
  const displayedUpcoming = showAllUpcoming ? upcoming : upcoming.slice(0, 3);

  const timelineVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
  };

  return (
    <div className="min-h-screen bg-background" ref={containerRef}>
      <SEO 
        title="Learning Dashboard" 
        description="Track my daily progress through the Complete Data Science, Machine Learning, Deep Learning, NLP Bootcamp."
        canonical="https://hasnainzia.com/learning"
      />
      <Section
        id="learning-dashboard"
        title="Growth Dashboard"
        subtitle="Documenting my daily progress through the Complete Data Science, Machine Learning, Deep Learning, NLP Bootcamp."
        className="pt-32 pb-12 relative"
        isMain={true}
      >
        <div className="relative z-10">
          {isLoading ? (
            <div className="animate-pulse space-y-12">
              {/* Metrics Skeleton */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-32 bg-muted/70 rounded-2xl dark:bg-muted/30"></div>
                ))}
              </div>
              
              {/* Charts Skeleton */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
                <div className="h-[350px] bg-muted/70 rounded-2xl dark:bg-muted/30"></div>
                <div className="h-[350px] bg-muted/70 rounded-2xl dark:bg-muted/30"></div>
              </div>

              {/* Course Info Skeleton */}
              <div className="h-24 bg-muted/70 rounded-2xl dark:bg-muted/30"></div>

              {/* Timeline Skeleton */}
              <div className="space-y-6 ml-4 md:ml-6 pl-6 md:pl-8 border-l border-border/50">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-40 bg-muted/70 rounded-2xl dark:bg-muted/30 relative">
                     <div className="absolute -left-[37px] top-4 w-6 h-6 rounded-full bg-muted border-4 border-background"></div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Minimal Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {[
                { label: 'Learning Streak', value: '1 Day', icon: Flame, color: 'text-secondary', chart: 'line' },
                { label: 'Projects Built', value: '0', icon: Code, color: 'text-primary', chart: 'bar' },
                { label: 'Blog Posts', value: '0', icon: BookOpen, color: 'text-primary', chart: 'wave' },
                { label: 'Consistency', value: 'High', icon: Target, color: 'text-accent', chart: 'radar' },
              ].map((metric, i) => (
                <div key={i} className="p-4 glass-card flex flex-col items-center text-center gap-2 relative overflow-hidden group">
              <metric.icon className={`w-5 h-5 ${metric.color} relative z-10`} />
              <div className="type-heading text-foreground relative z-10">{metric.value}</div>
              <div className="type-caption text-muted-foreground relative z-10">{metric.label}</div>
              
              {/* Abstract Data Visualization Backgrounds */}
              <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none flex items-end justify-center">
                {metric.chart === 'line' && (
                  <svg viewBox="0 0 100 50" className="w-full h-full preserve-3d" preserveAspectRatio="none">
                    <path d="M0,50 L20,30 L40,40 L60,10 L80,20 L100,5" fill="none" stroke="currentColor" strokeWidth="2" className="text-foreground" />
                    <path d="M0,50 L20,30 L40,40 L60,10 L80,20 L100,5 L100,50 Z" fill="currentColor" className="text-foreground/20" />
                  </svg>
                )}
                {metric.chart === 'bar' && (
                  <div className="flex items-end gap-1 w-full h-1/2 px-2">
                    {[40, 70, 45, 90, 60, 80].map((h, j) => (
                      <div key={j} className="flex-1 bg-foreground rounded-t-sm" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                )}
                {metric.chart === 'wave' && (
                  <svg viewBox="0 0 100 50" className="w-full h-full" preserveAspectRatio="none">
                    <path d="M0,25 C20,40 40,10 60,25 C80,40 100,10 100,10 L100,50 L0,50 Z" fill="currentColor" className="text-foreground" />
                  </svg>
                )}
                {metric.chart === 'radar' && (
                  <svg viewBox="0 0 100 100" className="w-24 h-24 opacity-50 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <polygon points="50,10 90,30 90,70 50,90 10,70 10,30" fill="none" stroke="currentColor" strokeWidth="2" className="text-foreground" />
                    <polygon points="50,30 70,45 70,65 50,75 30,65 30,45" fill="none" stroke="currentColor" strokeWidth="2" className="text-foreground" />
                    <circle cx="50" cy="50" r="3" fill="currentColor" className="text-foreground" />
                  </svg>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Analytics Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Learning Progress Chart */}
          <div className="p-5 md:p-6 glass-card flex flex-col">
            <div className="mb-6">
              <h3 className="type-large-body text-foreground mb-1">Learning Progress</h3>
              <p className="type-caption text-muted-foreground">Hours spent learning over the last 7 days</p>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={learningProgressData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Area type="monotone" dataKey="hours" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorHours)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Project Completion Chart */}
          <div className="p-5 md:p-6 glass-card flex flex-col">
            <div className="mb-6">
              <h3 className="type-large-body text-foreground mb-1">Project Completion Rates</h3>
              <p className="type-caption text-muted-foreground">Projects completed vs ongoing in 2026</p>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={projectCompletionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <RechartsTooltip
                    cursor={{ fill: 'hsl(var(--foreground)/0.05)' }}
                    contentStyle={{ backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', color: 'hsl(var(--muted-foreground))' }} />
                  <Bar dataKey="completed" name="Completed" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="ongoing" name="Ongoing" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="mb-8 p-5 md:p-6 glass-card bg-primary/5">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div>
              <h2 className="type-h3-20 text-foreground mb-1">Complete Data Science, Machine Learning, Deep Learning & NLP Bootcamp</h2>
              <p className="type-small-body text-muted-foreground max-w-2xl">
                Instructor: Krish Naik | Organization: KRISHAI Technologies Private Limited | Platform: Udemy
              </p>
            </div>
            <div className="flex flex-col gap-1.5 min-w-[150px] md:min-w-[200px] w-full md:w-auto">
              <div className="flex items-center justify-between type-caption">
                <span className="text-muted-foreground">Progress</span>
                <span className="type-caption font-bold text-primary">Day 1 / 20</span>
              </div>
              <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '5%' }} />
              </div>
            </div>
          </div>
        </div>

        <motion.div 
          className="relative border-l border-border/50 ml-4 md:ml-6 space-y-6" 
          ref={timelineRef}
          variants={timelineVariants}
          initial="hidden"
          animate={isTimelineInView ? "visible" : "hidden"}
        >
          {completedOrInProgress.map((entry, index) => (
            <motion.div
              key={entry.day}
              variants={itemVariants}
              className="relative pl-6 md:pl-8"
            >
              {/* Timeline dot */}
              <div className={`absolute -left-[13px] top-1.5 w-6 h-6 rounded-full border-4 border-background flex items-center justify-center ${
                entry.progress === 'completed' ? 'bg-accent' : 'bg-primary'
              }`}>
                {entry.progress === 'completed' ? (
                  <CheckCircle2 className="w-3 h-3 text-accent-foreground" />
                ) : (
                  <Clock className="w-3 h-3 text-primary-foreground" />
                )}
              </div>

              <div className={`p-4 md:p-5 glass-card transition-all ${
                entry.progress === 'completed' ? 'border-accent/20 shadow-[0_0_20px_-10px_hsl(var(--accent)/0.1)]' : 'border-primary/20'
              }`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`type-small-10 px-2 py-0.5 rounded-full ${
                        entry.progress === 'completed' ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'
                      }`}>
                        Day {entry.day}
                      </span>
                      {entry.date && (
                        <span className="flex items-center gap-1 type-small-10 text-muted-foreground">
                          <Calendar className="w-2.5 h-2.5" />
                          {entry.date}
                        </span>
                      )}
                    </div>
                    <h3 className="type-large-body text-foreground">{entry.title}</h3>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="flex flex-wrap gap-1.5">
                    {entry.topics.map((topic, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-muted text-foreground/80 border border-border/50">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {entry.notes && (
                  <div className="mt-3 pt-3 border-t border-border/50">
                    <p className="type-caption text-foreground/70">
                      {entry.notes}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {/* Upcoming Section */}
          {upcoming.length > 0 && (
            <motion.div variants={itemVariants} className="relative pl-6 md:pl-8 pt-2">
              <div className="absolute -left-[13px] top-4 w-6 h-6 rounded-full border-4 border-background flex items-center justify-center bg-muted">
                <Circle className="w-3 h-3 text-muted-foreground" />
              </div>
              
              <div className="p-4 md:p-5 glass-card opacity-70">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="type-large-body text-foreground">Upcoming</h3>
                  <span className="type-small-10 px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                    {upcoming.length} Remaining
                  </span>
                </div>
                
                <div className="space-y-1.5 transition-all duration-300">
                  {displayedUpcoming.map((entry) => (
                    <div 
                      key={entry.day}
                      className="flex items-center gap-2 p-2 rounded-lg bg-background/50 border border-border/50 animate-in fade-in slide-in-from-top-2 duration-300"
                    >
                      <span className="type-small-10 text-muted-foreground min-w-[40px]">Day {entry.day}</span>
                      <span className="type-caption text-foreground/80 truncate">{entry.title}</span>
                    </div>
                  ))}
                </div>

                {upcoming.length > 3 && (
                  <button 
                    onClick={() => setShowAllUpcoming(!showAllUpcoming)}
                    className="mt-3 w-full py-1.5 flex items-center justify-center gap-1.5 type-small-10 text-muted-foreground hover:text-primary transition-colors rounded-md hover:bg-primary/5"
                  >
                    {showAllUpcoming ? (
                      <>Show Less <ChevronUp className="w-2.5 h-2.5" /></>
                    ) : (
                      <>View All <ChevronDown className="w-2.5 h-2.5" /></>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
        </>
        )}
        </div>
      </Section>

      <Certifications className="pt-12 pb-24" />
    </div>
  );
}
