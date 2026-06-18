import { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export function NewsletterSubscription() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setStatus('success');
        setMessage(data.message);
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Network error. Please try again later.');
    }
    
    // Reset status after 5 seconds
    setTimeout(() => {
      setStatus('idle');
      setMessage('');
    }, 5000);
  };

  return (
    <div className="w-full max-w-md">
      <h4 className="type-large-body text-foreground mb-fib-2">Subscribe to Newsletter</h4>
      <p className="type-small-body text-muted-foreground mb-fib-3">
        Get the latest articles, project updates, and AI insights delivered to your inbox.
      </p>
      
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <div className="absolute inset-y-0 left-0 pl-fib-3 flex items-center pointer-events-none">
          <Mail className="h-4 w-4 text-muted-foreground" />
        </div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your.email@example.com"
          required
          disabled={status === 'loading' || status === 'success'}
          className="w-full pl-fib-8 pr-fib-13 py-fib-2 bg-muted border border-border rounded-lg type-small-body focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all disabled:opacity-70"
        />
        <button
          type="submit"
          disabled={status === 'loading' || status === 'success' || !email}
          className="absolute inset-y-1 right-1 px-fib-3 flex items-center justify-center bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {status === 'loading' ? (
            <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </button>
      </form>
      
      {status === 'success' && (
        <div className="mt-fib-3 flex items-start gap-fib-2 text-accent type-small-body animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{message}</span>
        </div>
      )}
      
      {status === 'error' && (
        <div className="mt-fib-3 flex items-start gap-fib-2 text-destructive type-small-body animate-in fade-in slide-in-from-bottom-2">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
