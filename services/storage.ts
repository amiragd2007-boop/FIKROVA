import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppData } from './types';
import { prototypeCoachReply } from './coaching';
// Keep the Phase 1 storage key: migration extends the existing account, never replaces it.
const accountKey = 'fikrova.phase1';
export const initialData: AppData = {
 registered: false, role: 'Founder', name: 'Alex Morgan', email: '', title: 'Founder & creative thinker',
 bio: 'Building meaningful ideas at the intersection of creativity and technology.',
 interests: [], industry: 'Creative Technology', stage: 'Seed', funding: '$250,000', project: 'StudioNova',
 mode: 'dark', language: 'en', contactSync: false, frozen: false,
 saved: [], liked: [], following: ['Maya Chen'], connections: [], applied: [], completed: [],
 suggestions: [], artworks: [], messages: {}, notificationsRead: false,
 startups: [], interested: [], notifications: [], comments: {}, assessment: Array(7).fill(null),
 lessonProgress: {}, activity: [], dismissedNotifications: [], contacts: [],
};
export function migrateAccount(stored: Partial<AppData>): AppData {
 const data = { ...initialData, ...stored };
 const arrayKeys = ['interests', 'startups', 'interested', 'notifications', 'activity', 'dismissedNotifications', 'assessment', 'artworks', 'suggestions', 'saved', 'liked', 'following', 'connections', 'applied', 'completed', 'contacts'] as const;
 for (const key of arrayKeys) {
  if (!Array.isArray(data[key])) (data as unknown as Record<string, unknown>)[key] = initialData[key];
 }
 data.comments = data.comments && typeof data.comments === 'object' ? data.comments : {};
 data.lessonProgress = data.lessonProgress && typeof data.lessonProgress === 'object' ? data.lessonProgress : {};
 data.messages = data.messages && typeof data.messages === 'object' ? data.messages : {};
 data.artworks = data.artworks.map(a => ({ ...a, owned: true }));
 data.mode = data.mode === 'light' ? 'light' : 'dark';
 data.language = data.language === 'ar' ? 'ar' : 'en';
 data.role = ['Founder', 'Investor', 'Visitor'].includes(data.role) ? data.role : 'Founder';
 data.assessment = Array.from({ length: 7 }, (_, i) => {
  const value = data.assessment[i]; return typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.min(4, Math.round(value))) : null;
 });
 // Phase 1 contactSync was only a preference; do not treat it as a granted permission.
 if (!data.contacts.length) data.contactSync = false;
 return data;
}
export async function loadAccount(): Promise<AppData> {
 const raw = await AsyncStorage.getItem(accountKey);
 if (!raw) return migrateAccount({});
 try { return migrateAccount(JSON.parse(raw)); } catch { return migrateAccount({}); }
}
export async function storeAccount(data: AppData) { await AsyncStorage.setItem(accountKey, JSON.stringify(data)); }
export function validateRegistration(email: string, password: string) {
 if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'Enter a valid email address.';
 if (password.length < 6) return 'Use at least 6 characters for your password.';
 return '';
}
export const coachReply = prototypeCoachReply;
