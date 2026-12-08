export type Role = 'Founder' | 'Investor' | 'Visitor';
export type Artwork = { id: string; title: string; creator: string; category: string; height: number; kind: number; image?: string; description: string; tags: string[] };
export type Suggestion = { id: string; title: string; description: string; category: string; author: string };
export type ChatMessage = { id: string; text: string; mine: boolean };
export type AppData = {
  registered: boolean; role: Role; name: string; email: string; title: string; bio: string;
  interests: string[]; industry: string; stage: string; funding: string; project: string;
  mode: 'dark' | 'light'; language: 'en' | 'ar'; contactSync: boolean; frozen: boolean;
  saved: string[]; liked: string[]; following: string[]; connections: string[];
  applied: string[]; completed: string[]; suggestions: Suggestion[]; artworks: Artwork[];
  messages: Record<string, ChatMessage[]>; notificationsRead: boolean;
};
