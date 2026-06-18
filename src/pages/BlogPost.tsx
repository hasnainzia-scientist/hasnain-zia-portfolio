import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, ChevronRight, Tag, ArrowRight } from 'lucide-react';
import hljs from 'highlight.js';
import { useTheme } from '../components/ThemeProvider';
import { IdentityCard } from '../components/ui/IdentityCard';
import { CommentsSection } from '../components/ui/CommentsSection';
import { motion, useScroll, useSpring } from 'motion/react';
import SEO from '../components/SEO';

const mockPost = {
  id: 'building-agentic-pipelines',
  title: 'My First Autonomous Data Agent: A LangChain Experiment',
  date: 'Oct 15, 2025',
  readTime: '8 min read',
  category: 'AI Agents',
  tags: ['LangChain', 'Python', 'Learning in Public'],
  content: `
    <h2 id="introduction">Introduction</h2>
    <p>As a beginner in Data Science, the concept of "AI Agents" always felt like magic to me. How does a script know what to do without explicit if/else statements? To find out, I decided to build one.</p>
    <p>This post documents my journey of building a simple autonomous data agent using Python and LangChain. The goal? An agent that can take a natural language question, query a SQLite database, and summarize the results.</p>
    
    <h2 id="the-setup">The Setup</h2>
    <p>Before diving into the agent, I needed a playground. I created a simple SQLite database containing mock sales data. Nothing fancy, just enough to test the agent's SQL generation capabilities.</p>
    
    <h2 id="building-the-agent">Building the Agent</h2>
    <p>I used LangChain's <code>create_sql_agent</code>. It was surprisingly straightforward to set up, but the real challenge was in the prompt engineering.</p>
    
    <pre><code class="language-python">
# My initial, naive setup
from langchain.agents import create_sql_agent
from langchain.agents.agent_toolkits import SQLDatabaseToolkit
from langchain.sql_database import SQLDatabase
from langchain.llms.openai import OpenAI

db = SQLDatabase.from_uri("sqlite:///sales.db")
llm = OpenAI(temperature=0)
toolkit = SQLDatabaseToolkit(db=db, llm=llm)

agent_executor = create_sql_agent(
    llm=llm,
    toolkit=toolkit,
    verbose=True
)

agent_executor.run("What were the total sales in Q3?")
    </code></pre>
    
    <h2 id="the-struggle">The Struggle: Hallucinations</h2>
    <p>Initially, the agent kept hallucinating column names. It assumed my table had a <code>revenue</code> column when it was actually called <code>total_sales</code>. I learned that providing the schema context in the prompt is crucial.</p>
    
    <h2 id="key-takeaways">Key Takeaways</h2>
    <ul>
      <li><strong>Prompting is Programming:</strong> The instructions you give the LLM are just as important as the Python code.</li>
      <li><strong>Tools are Powerful:</strong> Giving an LLM access to external tools (like a database) turns it from a chatbot into an engine.</li>
      <li><strong>Start Small:</strong> Building a simple agent taught me more than reading 10 tutorials.</li>
    </ul>
    
    <h2 id="whats-next">What's Next?</h2>
    <p>Next, I want to try adding memory to the agent so it can handle follow-up questions. Stay tuned!</p>
  `
};

const relatedPosts = [
  {
    id: 'pandas-vs-sql',
    title: 'Pandas vs SQL: When to use which?',
    date: 'Sep 28, 2025',
    category: 'Data Science'
  },
  {
    id: 'bootcamp-month-1',
    title: 'Month 1 of Data Science Bootcamp',
    date: 'Sep 10, 2025',
    category: 'Journey'
  }
];

export default function BlogPost() {
  const { id } = useParams();
  const [activeSection, setActiveSection] = useState('introduction');
  const { theme } = useTheme();
  
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // In a real app, fetch post by id. Using mockPost for now.
  const post = mockPost;

  useEffect(() => {
    // Dynamic import of highlight.js theme based on current app theme
    const loadTheme = () => {
      const existingLink = document.getElementById('hljs-theme');
      if (existingLink) {
        existingLink.remove();
      }

      const link = document.createElement('link');
      link.id = 'hljs-theme';
      link.rel = 'stylesheet';
      
      // Determine actual theme if 'system' is selected
      let activeTheme = theme;
      if (theme === 'system') {
        activeTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }

      if (activeTheme === 'dark') {
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css';
      } else {
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-light.min.css';
      }
      
      document.head.appendChild(link);
    };

    loadTheme();
  }, [theme]);

  useEffect(() => {
    // Highlight code blocks
    document.querySelectorAll('pre code').forEach((block) => {
      // Prevent double highlighting
      if (!block.classList.contains('hljs')) {
        hljs.highlightElement(block as HTMLElement);
      }
    });

    const handleScroll = () => {
      const headings = document.querySelectorAll('h2');
      let currentActive = '';
      
      headings.forEach((heading) => {
        const top = heading.getBoundingClientRect().top;
        if (top >= 0 && top <= 300) {
          currentActive = heading.id;
        }
      });

      if (currentActive) {
        setActiveSection(currentActive);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [post]);

  if (!post) return <div className="min-h-screen flex items-center justify-center">Post not found</div>;

  const tableOfContents = [
    { id: 'introduction', title: 'Introduction' },
    { id: 'the-setup', title: 'The Setup' },
    { id: 'building-the-agent', title: 'Building the Agent' },
    { id: 'the-struggle', title: 'The Struggle: Hallucinations' },
    { id: 'key-takeaways', title: 'Key Takeaways' },
    { id: 'whats-next', title: 'What\'s Next?' },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "author": {
      "@type": "Person",
      "name": "Hasnain Zia",
      "url": "https://hasnainzia.com"
    },
    "datePublished": new Date(post.date).toISOString(),
    "url": `https://hasnainzia.com/blog/${post.id}`
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-background relative" ref={containerRef}>
      <SEO 
        title={post.title} 
        description="Read this article by Hasnain Zia."
        keywords={post.tags.join(', ')}
        canonical={`https://hasnainzia.com/blog/${post.id}`}
        schema={articleSchema}
      />
      
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
        style={{ scaleX }}
      />

      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 type-small-body">
          <ArrowLeft className="w-4 h-4" />
          Back to Logbook
        </Link>
        
        <div className="grid lg:grid-cols-[1fr_300px] gap-12 items-start">
          {/* Main Content */}
          <motion.article 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-full"
          >
            <div className="mb-12">
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="px-3 py-1 type-small-10 rounded-full bg-primary/10 text-primary border border-primary/20">
                  {post.category}
                </span>
                <div className="flex items-center gap-4 type-small-body text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
              
              <h1 className="type-h2 md:type-large-title text-foreground mb-8">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap gap-2 pb-8 border-b border-border">
                {post.tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1 type-caption text-muted-foreground bg-muted px-2 py-1 rounded-md">
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div 
              className="prose dark:prose-invert max-w-none prose-headings:font-display prose-headings:font-semibold prose-headings:tracking-tight prose-h2:type-h2 prose-h2:mt-16 prose-h2:mb-6 prose-p:text-muted-foreground prose-p:type-body prose-pre:bg-background prose-pre:border prose-pre:border-border prose-pre:rounded-xl prose-li:text-muted-foreground prose-li:type-body prose-strong:text-foreground prose-a:text-primary hover:prose-a:text-primary/80"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Author Box */}
            <div className="mt-20 p-8 glass-card flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="shrink-0 flex items-center justify-center">
                <IdentityCard size="sm" />
              </div>
              <div className="text-center sm:text-left mt-4 sm:mt-0">
                <Link to="/about" className="group/author">
                  <h3 className="type-h3-20 text-foreground mb-2 group-hover/author:text-primary transition-colors">Hasnain Zia</h3>
                </Link>
                <p className="type-body text-muted-foreground mb-4">
                  Computer Science student at VU Pakistan. On a mission to make a name in Data Science and AI. I believe in learning together and documenting the journey.
                </p>
                <a href="https://www.linkedin.com/in/hasnainzia-diginain/" target="_blank" rel="noopener noreferrer" className="type-small-body text-primary hover:underline">
                  Connect on LinkedIn
                </a>
              </div>
            </div>

            {/* Related Posts */}
            <div className="mt-16 pt-16 border-t border-border">
              <h3 className="type-heading text-foreground mb-8">Related Logs</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {relatedPosts.map(related => (
                  <Link key={related.id} to={`/blog/${related.id}`} className="group block p-6 glass-card hover:border-primary/50 transition-all duration-300">
                    <span className="type-caption text-primary mb-2 block">{related.category}</span>
                    <h4 className="type-large-body text-foreground group-hover:text-primary transition-colors mb-4">{related.title}</h4>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="type-small-body text-muted-foreground">{related.date}</span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Comments Section */}
            <CommentsSection postId={post.id} />
          </motion.article>

          {/* Sidebar TOC */}
          <motion.aside 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            className="hidden lg:block sticky top-32"
          >
            <div className="p-6 glass-card">
              <h3 className="type-small-body text-foreground mb-6">Table of Contents</h3>
              <nav className="flex flex-col gap-4">
                {tableOfContents.map((item) => (
                  <a 
                    key={item.id}
                    href={`#${item.id}`}
                    className={`type-small-body flex items-center gap-3 transition-all duration-300 ${
                      activeSection === item.id 
                        ? 'text-primary font-medium translate-x-2' 
                        : 'text-muted-foreground hover:text-foreground hover:translate-x-1'
                    }`}
                  >
                    {activeSection === item.id && <ChevronRight className="w-4 h-4 text-primary shrink-0" />}
                    <span className={activeSection === item.id ? '' : 'pl-7'}>{item.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </motion.aside>
        </div>
      </div>
    </div>
  );
}
