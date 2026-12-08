import { Activity, AppData, AppNotification, Role } from './types';
export function makeId(prefix: string) { return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; }
export function timeLabel(value?: string) {
 if (!value) return 'Example';
 const date = new Date(value); if (!Number.isFinite(date.getTime())) return 'Earlier';
 return date.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}
export function activityEvent(role: Role, type: Activity['type'], target: string): Activity { return { id: makeId('event'), role, type, target, createdAt: new Date().toISOString() }; }
export function localNotification(role: Role, kind: AppNotification['kind'], title: string, description: string, section: string, itemId?: string): AppNotification {
 return { id: makeId('notification'), role, kind, title, description, section, itemId, createdAt: new Date().toISOString(), read: false };
}
export function getInsights(data: AppData, days: number) {
 const visitor = data.role === 'Visitor'; const targets = visitor ? data.artworks.map(a => a.id) : data.startups.map(s => s.id);
 const now = Date.now(); const cutoff = now - days * 86400000;
 const events = data.activity.filter(e => Date.parse(e.createdAt) >= cutoff && (targets.includes(e.target) || (e.type === 'profileView' && e.target === 'self' && e.role === data.role)));
 const views = events.filter(e => e.type === (visitor ? 'artworkView' : 'startupView')).length;
 const actions = events.filter(e => ['like', 'comment', 'share', 'save', 'interest'].includes(e.type)).length;
 const profileVisits = events.filter(e => e.type === 'profileView').length;
 const interest = data.interested.filter(id => targets.includes(id)).length;
 const likes = data.liked.filter(id => targets.includes(id)).length;
 const reach = new Set(events.filter(e => e.type === (visitor ? 'artworkView' : 'startupView')).map(e => e.target)).size;
 const engagement = views ? Math.min(100, Math.round(actions / views * 100)) : 0;
 const visibility = targets.length ? Math.round(reach / targets.length * 100) : 0;
 const chart = Array.from({ length: 7 }, (_, index) => {
  const start = now - (7 - index) * days / 7 * 86400000;
  const end = now - (6 - index) * days / 7 * 86400000;
  return events.filter(e => e.type === (visitor ? 'artworkView' : 'startupView') && Date.parse(e.createdAt) >= start && Date.parse(e.createdAt) <= end).length;
 });
 return { views, actions, profileVisits, interest, likes, reach, engagement, visibility, chart };
}
