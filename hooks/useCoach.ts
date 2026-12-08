import { useCallback, useEffect, useRef, useState } from 'react';
import { coachReply } from '@/services/storage';
import { ChatMessage } from '@/services/types';
import { useAccount } from './useAccount';
export function useCoach() {
 const { data, update } = useAccount();
 const [busy, setBusy] = useState(false);
 const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
 const pending = useRef<ChatMessage[]>([]);
 const messages = data.messages.coach || [{ id: 'intro', mine: false, text: 'Hello! I am your FIKROVA demo coach. Share your idea or paste your pitch. Let us make it investor-ready.' }];
 useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
 const send = useCallback((text: string) => {
  if (!text.trim() || busy) return;
  const next = [...messages, { id: `${Date.now()}`, mine: true, text: text.trim() }];
  pending.current = next; update({ messages: { ...data.messages, coach: next } }); setBusy(true);
  timer.current = setTimeout(() => { update({ messages: { ...data.messages, coach: [...pending.current, { id: `${Date.now()}-reply`, mine: false, text: coachReply(text) }] } }); setBusy(false); }, 1100);
 }, [messages, data.messages, update, busy]);
 return { messages, busy, send };
}
