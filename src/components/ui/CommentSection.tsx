import { useState } from 'react';
import { useComments } from '@/hooks/useComments';
import { MessageSquare, Send } from 'lucide-react';
import styles from '@/components/ui/CommentSection.module.css';

type CommentSectionProps = {
  componentId: string;
};

export default function CommentSection({ componentId }: CommentSectionProps) {
  const { comments, submitComment } = useComments(componentId);
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!text.trim()) {
      setError('Comment cannot be empty.');
      return;
    }
    submitComment(author, text);
    setText('');
    setAuthor('');
    setError('');
  }

  function formatDate(ts: number) {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ts));
  }

  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <MessageSquare size={16} />
        <span>Comments</span>
        <span className={styles.count}>{comments.length}</span>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          type="text"
          placeholder="Your name (optional)"
          value={author}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)}
          maxLength={60}
        />
        <div className={styles.textareaRow}>
          <textarea
            className={styles.textarea}
            placeholder="Share your thoughts on this component..."
            value={text}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setText(e.target.value)}
            rows={3}
            maxLength={500}
          />
          <button className={styles.submitBtn} type="submit" aria-label="Post comment">
            <Send size={15} />
          </button>
        </div>
        {error && <p className={styles.error}>{error}</p>}
      </form>

      <div className={styles.list}>
        {comments.length === 0 && (
          <div className={styles.empty}>No comments yet — be the first to share!</div>
        )}
        {comments.map(c => (
          <div key={c.id} className={styles.comment}>
            <div className={styles.commentHeader}>
              <span className={styles.avatar}>
                {(c.author[0] || '?').toUpperCase()}
              </span>
              <span className={styles.commentAuthor}>{c.author}</span>
              <span className={styles.commentDate}>{formatDate(c.timestamp)}</span>
            </div>
            <p className={styles.commentText}>{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
