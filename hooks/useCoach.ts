import { useCallback, useEffect, useRef, useState } from 'react';
import { prototypeCoachReply } from '@/services/coaching';
import { makeId } from '@/services/activity';
import { useAccount } from './useAccount';
import { useAppActions } from './useAppActions';
export function useCoach() {
 const { data } = useAccount(); const { appendMessage } = useAppActions();
 const [busy, setBusy] = useState(false); const timer = useRef<ReturnType<typeof setTimeout> | null>(null); const locked = useRef(false);
 const messages = data.messages.coach || [{ id: 'intro', mine: false, text: 'I am your FIKROVA prototype coach. Share your startup story or ask about a pitch. I offer preset educational guidance, not real AI analysis.' }];
 useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
 const send = useCallback((text: string) => {
  if (!text.trim() || locked.current || data.frozen) return;
  locked.current = true; appendMessage('coach', { id: makeId('coach'), mine: true, text: text.trim(), createdAt: new Date().toISOString() }, messages); setBusy(true);
  timer.current = setTimeout(() => { appendMessage('coach', { id: makeId('reply'), mine: false, text: prototypeCoachReply(text), createdAt: new Date().toISOString() }); setBusy(false); locked.current = false; }, 900);
 }, [messages, appendMessage, data.frozen]);
 return { messages, busy, send };
}
