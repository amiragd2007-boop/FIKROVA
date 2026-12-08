import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppData } from './types';
export const initialData: AppData = {
  registered: false, role: 'Founder', name: 'Alex Morgan', email: '', title: 'Founder & creative thinker',
  bio: 'Building meaningful ideas at the intersection of creativity and technology.',
  interests: [], industry: 'Creative Technology', stage: 'Seed', funding: '$250,000', project: 'StudioNova',
  mode: 'dark', language: 'en', contactSync: false, frozen: false,
  saved: [], liked: [], following: ['Maya Chen'], connections: [], applied: [], completed: [],
  suggestions: [], artworks: [], messages: {}, notificationsRead: false,
};
export async function loadAccount(): Promise<AppData> {
  try { const raw = await AsyncStorage.getItem('fikrova.phase1'); return raw ? { ...initialData, ...JSON.parse(raw) } : { ...initialData }; }
  catch { return { ...initialData }; }
}
export async function storeAccount(data: AppData) { await AsyncStorage.setItem('fikrova.phase1', JSON.stringify(data)); }
export function validateRegistration(email: string, password: string) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'Enter a valid email address.';
  if (password.length < 6) return 'Use at least 6 characters for your password.';
  return '';
}
export function coachReply(text: string) {
  const value = text.toLowerCase();
  if (value.includes('deck') || value.includes('pitch') || value.includes('presentation')) return 'Pitch review · Demo feedback\n\n1. Lead with a specific customer problem, not your product.\n2. Quantify the market and explain your wedge.\n3. Show evidence: pilots, revenue, or retention.\n4. Make your funding ask explicit, with 18-month milestones.\n\nYour next step: share your opening paragraph and I will help sharpen it.';
  if (value.includes('weak') || value.includes('risk')) return 'Risk assessment · Demo feedback\n\nThe most common gaps are an unvalidated customer need, an unclear revenue model, and assumptions about acquisition cost.\n\nTest one assumption this week: interview five target customers and record what they already pay to solve the problem.';
  return 'Founder coaching · Demo feedback\n\nStart with three things: who your customer is, the problem you solve, and what makes your approach different.\n\nFor a stronger story, connect each claim to evidence. Tell me your idea or paste your pitch and we can work through it together.';
}
