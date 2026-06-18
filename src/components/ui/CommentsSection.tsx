import { useState, useEffect } from 'react';
import { MessageSquare, Send, User, Clock, AlertCircle } from 'lucide-react';

interface Comment {
  id: string;
  name: string;
  content: string;
  createdAt: string;
}

interface CommentsSectionProps {
  postId: string;
}

export function CommentsSection({ postId }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [isLoadingComments, setIsLoadingComments] = useState(true);

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    setIsLoadingComments(true);
    try {
      const response = await fetch(`/api/comments/${postId}`);
      const data = await response.json();
      if (data.success) {
        setComments(data.comments);
      }
    } catch (error) {
      console.error('Failed to fetch comments:', error);
    } finally {
      setIsLoadingComments(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;

    setStatus('loading');
    
    try {
      const response = await fetch(`/api/comments/${postId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, content }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setStatus('success');
        setComments([...comments, data.comment]);
        setName('');
        setContent('');
      } else {
        setStatus('error');
        setMessage(data.message || 'Failed to post comment.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Network error. Please try again later.');
    }
    
    setTimeout(() => {
      setStatus('idle');
      setMessage('');
    }, 3000);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="mt-fib-13 pt-fib-13 border-t border-border">
      <div className="flex items-center gap-fib-3 mb-fib-8">
        <MessageSquare className="w-6 h-6 text-primary" />
        <h3 className="type-heading text-foreground">
          Discussion ({comments.length})
        </h3>
      </div>

      {/* Comment Form */}
      <div className="glass-card p-fib-5 mb-fib-8">
        <h4 className="type-large-body text-foreground mb-fib-3">Leave a Comment</h4>
        <form onSubmit={handleSubmit} className="flex flex-col gap-fib-3">
          <div>
            <label htmlFor="name" className="block type-small-body text-muted-foreground mb-fib-1">
              Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-fib-3 flex items-center pointer-events-none">
                <User className="h-4 w-4 text-muted-foreground" />
              </div>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required
                disabled={status === 'loading'}
                className="w-full pl-fib-8 pr-fib-3 py-fib-2 bg-muted border border-border rounded-lg type-small-body focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all disabled:opacity-70"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="content" className="block type-small-body text-muted-foreground mb-fib-1">
              Comment
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your thoughts..."
              required
              rows={4}
              disabled={status === 'loading'}
              className="w-full p-fib-3 bg-muted border border-border rounded-lg type-small-body focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all disabled:opacity-70 resize-y"
            />
          </div>

          <div className="flex items-center justify-between mt-fib-2">
            <div>
              {status === 'error' && (
                <div className="flex items-center gap-fib-2 text-destructive type-small-body animate-in fade-in">
                  <AlertCircle className="w-4 h-4" />
                  <span>{message}</span>
                </div>
              )}
            </div>
            <button
              type="submit"
              disabled={status === 'loading' || !name.trim() || !content.trim()}
              className="inline-flex items-center gap-fib-2 px-fib-5 py-fib-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-70 disabled:cursor-not-allowed type-small-body font-medium"
            >
              {status === 'loading' ? (
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              ) : (
                <>
                  Post Comment
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Comments List */}
      <div className="space-y-fib-5">
        {isLoadingComments ? (
          <div className="flex justify-center py-fib-8">
            <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        ) : comments.length > 0 ? (
          comments.map((comment) => (
            <div key={comment.id} className="p-fib-5 rounded-2xl bg-muted/50 border border-border/50">
              <div className="flex items-center justify-between mb-fib-3">
                <div className="flex items-center gap-fib-3">
                  <div className="w-fib-8 h-fib-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {comment.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h5 className="type-small-body text-foreground">{comment.name}</h5>
                    <div className="flex items-center gap-fib-1 type-caption text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{formatDate(comment.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
              <p className="type-small-body text-muted-foreground whitespace-pre-wrap">
                {comment.content}
              </p>
            </div>
          ))
        ) : (
          <div className="text-center py-fib-13 bg-muted/30 rounded-2xl border border-border/50 border-dashed">
            <MessageSquare className="w-8 h-8 text-muted-foreground/50 mx-auto mb-fib-2" />
            <p className="type-small-body text-muted-foreground">No comments yet. Be the first to share your thoughts!</p>
          </div>
        )}
      </div>
    </div>
  );
}
