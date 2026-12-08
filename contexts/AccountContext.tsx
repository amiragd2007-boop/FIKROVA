import { createContext, ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { AppData } from '@/services/types';
import { activityEvent, localNotification } from '@/services/activity';
import { initialData, loadAccount, migrateAccount, storeAccount } from '@/services/storage';
type ToggleKey = 'saved' | 'liked' | 'following' | 'connections' | 'applied' | 'completed' | 'interested';
type AccountContextType = { data: AppData; ready: boolean; refreshing: boolean; storageError: string; update: (value: Partial<AppData>) => void; mutate: (action: (old: AppData) => AppData) => void; toggle: (key: ToggleKey, id: string) => void; refresh: () => Promise<void>; reset: () => void };
export const AccountContext = createContext<AccountContextType | undefined>(undefined);
export function AccountProvider({ children }: { children: ReactNode }) {
 const [data, setData] = useState<AppData>(initialData); const [ready, setReady] = useState(false);
 const [refreshing, setRefreshing] = useState(false); const [storageError, setStorageError] = useState('');
 const queue = useRef(Promise.resolve()); const latest = useRef(data); latest.current = data;
 const revision = useRef(0);
 useEffect(() => { let alive = true; loadAccount().then(value => { if (alive) { setData(value); setReady(true); } }).catch(() => { if (alive) { setData(migrateAccount({})); setStorageError('Device storage could not be loaded. Changes remain in memory.'); setReady(true); } }); return () => { alive = false; }; }, []);
 useEffect(() => { if (ready) queue.current = queue.current.then(() => storeAccount(data)).then(() => setStorageError('')).catch(() => { setStorageError('Changes are in memory. Device storage is unavailable.'); }); }, [data, ready]);
 const mutate = useCallback((action: (old: AppData) => AppData) => { revision.current += 1; setData(action); }, []);
 const update = useCallback((value: Partial<AppData>) => mutate(old => ({ ...old, ...value })), [mutate]);
 const toggle = useCallback((key: ToggleKey, id: string) => mutate(old => {
  if (old.frozen) return old;
  const removed = old[key].includes(id); const values = removed ? old[key].filter(item => item !== id) : [...old[key], id];
  let activity = old.activity; let notifications = old.notifications;
  if (!removed && ['liked', 'saved', 'interested'].includes(key)) activity = [...activity, activityEvent(old.role, key === 'liked' ? 'like' : key === 'saved' ? 'save' : 'interest', id)];
  if (!removed && ['connections', 'following', 'interested'].includes(key)) {
   notifications = [localNotification(old.role, key === 'connections' ? 'connection' : key === 'following' ? 'follow' : 'interest', key === 'connections' ? 'Connection request saved' : key === 'following' ? 'Following updated' : 'Startup interest saved', 'This action was saved locally. No remote user has been notified.', key === 'interested' ? 'startups' : 'discover', id), ...notifications];
  }
  return { ...old, [key]: values, activity, notifications };
 }), [mutate]);
 const refresh = useCallback(async () => {
  setRefreshing(true); const version = revision.current;
  try { await queue.current; await storeAccount(latest.current); const stored = await loadAccount(); if (version === revision.current) setData(stored); }
  catch { setStorageError('Unable to refresh device storage. Your in-memory data is preserved.'); }
  finally { setRefreshing(false); }
 }, []);
 const reset = useCallback(() => mutate(old => ({ ...initialData, mode: old.mode, language: old.language, saved: [], liked: [], following: [], messages: {}, suggestions: [], artworks: [], startups: [], notifications: [], activity: [], comments: {}, assessment: Array(7).fill(null) })), [mutate]);
 return <AccountContext.Provider value={{ data, ready, refreshing, storageError, update, mutate, toggle, refresh, reset }}>{children}</AccountContext.Provider>;
}
