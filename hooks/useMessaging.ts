import { useCallback, useEffect, useRef, useState } from 'react';
import { Attachment } from '@/services/types';
import { useLocalSearchParams } from 'expo-router';
import { publicStartups } from '@/services/startups';
import { communityPeople, introductoryMessage, pickAttachment, pickImage, threadKey } from '@/services/messaging';
import { makeId } from '@/services/activity';
import { useAccount } from './useAccount';
import { useAppActions } from './useAppActions';
export function useMessaging(person: string) {
 const { data } = useAccount(); const { appendMessage } = useAppActions(); const { startup } = useLocalSearchParams<{ startup?: string }>();
 const contact = communityPeople().find(p => p.id === person) || communityPeople()[0];
 const key = threadKey(data.role, person);
 const exampleStartup = data.role === 'Investor' ? publicStartups(data).find(s => s.person === person) : undefined;
 const legacy = data.messages[person] || [{ ...introductoryMessage(data.role, contact.name), attachment: exampleStartup ? { type: 'startup' as const, itemId: exampleStartup.id, name: exampleStartup.name } : undefined }];
 const messages = data.messages[key] || legacy;
 const [input, setInput] = useState(''); const [attachment, setAttachment] = useState<Attachment | null>(null); const [error, setError] = useState(''); const [typing, setTyping] = useState(false);
 const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
 useEffect(() => { setInput(''); const selected = startup ? publicStartups(data).find(s => s.id === startup) : undefined; setAttachment(selected ? { type: 'startup', itemId: selected.id, name: selected.name } : null); setTyping(false); return () => { if (timer.current) clearTimeout(timer.current); }; }, [key, startup]);
 const send = useCallback(() => {
  if (data.frozen || (!input.trim() && !attachment)) return;
  appendMessage(key, { id: makeId('message'), mine: true, text: input.trim(), attachment: attachment || undefined, createdAt: new Date().toISOString() }, messages);
  setInput(''); setAttachment(null); setError('');
 }, [data.frozen, input, attachment, key, messages, appendMessage]);
 const pick = async (type: 'image' | 'file' | 'pitch') => {
  try { const selected = type === 'image' ? await pickImage() : await pickAttachment(type === 'pitch'); if (selected) setAttachment(selected); setError(''); }
  catch (e) { setError(e instanceof Error ? e.message : 'Unable to select an attachment.'); }
 };
 const previewReply = () => {
  if (typing || data.frozen) return; setTyping(true);
  timer.current = setTimeout(() => { appendMessage(key, { id: makeId('example'), mine: false, text: data.role === 'Visitor' ? 'Prototype reply: Thank you for sharing your creative work. What inspired it?' : 'Prototype reply: Thank you for the summary. Could you describe your next milestone and how the funding will help?', createdAt: new Date().toISOString() }, messages); setTyping(false); }, 900);
 };
 return { contact, messages, input, setInput, attachment, setAttachment, error, typing, send, pick, previewReply };
}
