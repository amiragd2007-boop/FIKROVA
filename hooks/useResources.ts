import { useMemo, useState } from 'react';
import { jobs, seedSuggestions } from '@/services/catalog';
import { learningResources } from '@/services/learning';
import { useAccount } from './useAccount';
export function useSuggestions() {
 const { data } = useAccount(); const [filter, setFilter] = useState('All'); const [query, setQuery] = useState('');
 const items = useMemo(() => [...data.suggestions, ...seedSuggestions.map(s => ({ ...s, createdAt: '2026-12-01T12:00:00Z' }))].filter(s => (filter === 'All' || data.saved.includes(s.id)) && `${s.title} ${s.description} ${s.category} ${s.author}`.toLowerCase().includes(query.toLowerCase())), [data.suggestions, data.saved, query, filter]);
 return { items, filter, setFilter, query, setQuery };
}
export function useJobs() {
 const [filter, setFilter] = useState('All'); const [query, setQuery] = useState(''); const [expanded, setExpanded] = useState('');
 const items = useMemo(() => jobs.filter(j => (filter === 'All' || j.type === filter) && `${j.title} ${j.company} ${j.location} ${j.description}`.toLowerCase().includes(query.toLowerCase())), [filter, query]);
 return { items, filter, setFilter, query, setQuery, expanded, setExpanded };
}
export function useLearning() {
 const { data, mutate } = useAccount(); const [category, setCategory] = useState('All'); const [open, setOpen] = useState('');
 const items = learningResources.filter(l => category === 'All' || l.category === category);
 const progress = (id: string) => data.completed.includes(id) ? 100 : data.lessonProgress[id] || 0;
 const openLesson = (id: string) => { setOpen(open === id ? '' : id); if (open !== id) mutate(old => ({ ...old, lessonProgress: { ...old.lessonProgress, [id]: Math.max(25, old.lessonProgress[id] || 0) } })); };
 const advance = (id: string) => mutate(old => {
  const next = Math.min(100, (old.lessonProgress[id] || 25) + 25);
  return { ...old, lessonProgress: { ...old.lessonProgress, [id]: next }, completed: next === 100 && !old.completed.includes(id) ? [...old.completed, id] : old.completed };
 });
 const reset = (id: string) => mutate(old => ({ ...old, lessonProgress: { ...old.lessonProgress, [id]: 0 }, completed: old.completed.filter(l => l !== id) }));
 return { items, category, setCategory, open, openLesson, advance, progress, reset, total: learningResources.length };
}
