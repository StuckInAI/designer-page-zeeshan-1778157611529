import { useState, useCallback } from 'react';
import { getComments, addComment } from '@/lib/comments';
import type { Comment } from '@/types';

export function useComments(componentId: string) {
  const [comments, setComments] = useState<Comment[]>(() => getComments(componentId));

  const submitComment = useCallback(
    (author: string, text: string) => {
      if (!text.trim()) return;
      addComment(componentId, author, text);
      setComments(getComments(componentId));
    },
    [componentId]
  );

  const refresh = useCallback(() => {
    setComments(getComments(componentId));
  }, [componentId]);

  return { comments, submitComment, refresh };
}
