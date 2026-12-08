import { useMemo, useState } from 'react';
import { communityPeople, inboxPeople, threadKey } from '@/services/messaging';
import { publicStartups } from '@/services/startups';
import { roleNotifications } from '@/services/notifications';
import { useAccount } from './useAccount';
export function useDiscovery() {
 const { data } = useAccount(); const [query, setQuery] = useState(''); const [role, setRole] = useState('All'); const [industry, setIndustry] = useState('All');
 const profiles = useMemo(() => communityPeople().filter(p => (role === 'All' || p.role === role) && (industry === 'All' || p.industry === industry) && `${p.name} ${p.role} ${p.title} ${p.industry} ${p.interests.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase())), [query, role, industry]);
 const startups = useMemo(() => publicStartups(data).filter(s => (industry === 'All' || s.industry === industry) && `${s.name} ${s.industry} ${s.summary} ${s.ownerName}`.toLowerCase().includes(query.trim().toLowerCase())), [data.startups, industry, query]);
 return { query, setQuery, role, setRole, industry, setIndustry, profiles, startups };
}
export function useInbox() {
 const { data } = useAccount(); const [query, setQuery] = useState('');
 const items = useMemo(() => communityPeople().filter(p => inboxPeople(data.role).some(contact => contact.id === p.id) || Boolean(data.messages[threadKey(data.role, p.id)] || data.messages[p.id])).filter(p => `${p.name} ${p.title}`.toLowerCase().includes(query.toLowerCase())).map(p => {
  const messages = data.messages[threadKey(data.role, p.id)] || data.messages[p.id] || [];
  return { ...p, last: messages[messages.length - 1], count: messages.length };
 }).sort((a, b) => Date.parse(b.last?.createdAt || '1970-01-01') - Date.parse(a.last?.createdAt || '1970-01-01')), [data.role, data.messages, query]);
 return { items, query, setQuery };
}
export function useNotifications() {
 const { data, mutate } = useAccount(); const [filter, setFilter] = useState('All');
 const all = useMemo(() => roleNotifications(data), [data.role, data.notifications, data.dismissedNotifications, data.notificationsRead]);
 const items = filter === 'Unread' ? all.filter(n => !n.read) : filter === 'Local activity' ? all.filter(n => !n.demo) : all;
 const read = (id: string) => mutate(old => ({ ...old, notifications: old.notifications.map(n => n.id === id ? { ...n, read: true } : n), dismissedNotifications: old.dismissedNotifications.includes(id) ? old.dismissedNotifications : [...old.dismissedNotifications, id] }));
 const readAll = () => mutate(old => ({ ...old, notifications: old.notifications.map(n => n.role === old.role ? { ...n, read: true } : n), dismissedNotifications: [...new Set([...old.dismissedNotifications, ...all.map(n => n.id)])] }));
 return { items, unread: all.filter(n => !n.read).length, filter, setFilter, read, readAll };
}
