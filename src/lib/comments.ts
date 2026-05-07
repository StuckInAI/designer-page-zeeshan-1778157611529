import type { Comment } from '@/types';

const STORAGE_KEY = 'buttoncraft_comments';

function loadAll(): Record<string, Comment[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAll(data: Record<string, Comment[]>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function getComments(componentId: string): Comment[] {
  const all = loadAll();
  return all[componentId] ?? [];
}

export function addComment(componentId: string, author: string, text: string): Comment {
  const all = loadAll();
  const list = all[componentId] ?? [];
  const comment: Comment = {
    id: Math.random().toString(36).slice(2),
    componentId,
    author: author.trim() || 'Anonymous',
    text: text.trim(),
    timestamp: Date.now(),
  };
  all[componentId] = [...list, comment];
  saveAll(all);
  return comment;
}
