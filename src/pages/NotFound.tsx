import { Link } from 'react-router-dom';
import { Home, ArrowLeft, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <SEO 
        title="404 — Page Not Found" 
        description="The page you're looking for doesn't exist or has been moved."
      />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 text-center max-w-lg mx-auto flex flex-col items-center gap-8"
      >
        {/* Icon */}
        <div className="w-24 h-24 rounded-3xl bg-card border border-border flex items-center justify-center shadow-2xl">
          <AlertTriangle className="w-12 h-12 text-primary animate-pulse" />
        </div>

        {/* Error Code */}
        <h1 className="type-large-title brand-gradient-text font-bold">
          404
        </h1>

        {/* Message */}
        <div className="space-y-4">
          <h2 className="type-h3 text-foreground">
            Page Not Found
          </h2>
          <p className="type-large-body text-muted-foreground max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            to="/"
            className="relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground type-link font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_30px_hsl(var(--primary)/0.6)] overflow-hidden group"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <Home className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Go Home</span>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-card/50 backdrop-blur-md border border-white/10 text-foreground type-link font-bold hover:bg-white/5 transition-all hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        </div>

        {/* Status indicator */}
        <div className="mt-4 flex items-center gap-3 type-small-body text-muted-foreground bg-muted/30 px-6 py-3 rounded-full border border-border/50">
          <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
          <span>Error 404 — Route not recognized</span>
        </div>
      </motion.div>
    </div>
  );
}
