import { createContext, ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { AppData } from '@/services/types';
import { initialData, loadAccount, storeAccount } from '@/services/storage';
type AccountContextType = { data: AppData; ready: boolean; storageError: string; update: (value: Partial<AppData>) => void; toggle: (key: 'saved' | 'liked' | 'following' | 'connections' | 'applied' | 'completed', id: string) => void; reset: () => void };
export const AccountContext = createContext<AccountContextType | undefined>(undefined);
export function AccountProvider({ children }: { children: ReactNode }) {
 const [data, setData] = useState<AppData>(initialData);
 const [ready, setReady] = useState(false);
 const [storageError, setStorageError] = useState('');
 const queue = useRef(Promise.resolve());
 useEffect(() => { let alive = true; loadAccount().then(value => { if (alive) { setData(value); setReady(true); } }); return () => { alive = false; }; }, []);
 useEffect(() => { if (ready) queue.current = queue.current.then(() => storeAccount(data)).catch(() => { setStorageError('Changes are in memory. Device storage is unavailable.'); }); }, [data, ready]);
 const update = useCallback((value: Partial<AppData>) => setData(old => ({ ...old, ...value })), []);
 const toggle = useCallback((key: 'saved' | 'liked' | 'following' | 'connections' | 'applied' | 'completed', id: string) => setData(old => ({ ...old, [key]: old[key].includes(id) ? old[key].filter(item => item !== id) : [...old[key], id] })), []);
 const reset = useCallback(() => setData({ ...initialData, saved: [], liked: [], following: [], messages: {}, suggestions: [], artworks: [] }), []);
 return <AccountContext.Provider value={{ data, ready, storageError, update, toggle, reset }}>{children}</AccountContext.Provider>;
}
