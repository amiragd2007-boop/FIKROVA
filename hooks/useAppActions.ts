import { useCallback } from 'react';
import { Activity, Artwork, Attachment, ChatMessage, Startup, Suggestion } from '@/services/types';
import { activityEvent, localNotification, makeId } from '@/services/activity';
import { threadKey } from '@/services/messaging';
import { useAccount } from './useAccount';
export function useAppActions() {
 const { data, mutate } = useAccount();
 const record = useCallback((type: Activity['type'], target: string) => mutate(old => ({ ...old, activity: [...old.activity, activityEvent(old.role, type, target)] })), [mutate]);
 const saveStartup = useCallback((startup: Startup) => mutate(old => old.frozen ? old : ({ ...old, startups: [startup, ...old.startups.filter(s => s.id !== startup.id)], activity: [...old.activity, activityEvent(old.role, 'publish', startup.id)], notifications: [localNotification(old.role, 'project', 'Startup summary saved', `${startup.name} is discoverable in the local Investor discovery experience.`, 'startups', startup.id), ...old.notifications] })), [mutate]);
 const deleteStartup = useCallback((id: string) => mutate(old => old.frozen ? old : ({ ...old, startups: old.startups.filter(s => s.id !== id), saved: old.saved.filter(s => s !== id), interested: old.interested.filter(s => s !== id) })), [mutate]);
 const publishArtwork = useCallback((artwork: Artwork) => mutate(old => old.frozen ? old : ({ ...old, artworks: [artwork, ...old.artworks], activity: [...old.activity, activityEvent(old.role, 'publish', artwork.id)], notifications: [localNotification('Visitor', 'artwork', 'Artwork published', `${artwork.title} is now in Work and the local creative feed.`, 'work', artwork.id), ...old.notifications] })), [mutate]);
 const publishSuggestion = useCallback((suggestion: Suggestion) => mutate(old => old.frozen ? old : ({ ...old, suggestions: [suggestion, ...old.suggestions], notifications: [...(['Founder', 'Investor'] as const).map(role => localNotification(role, 'project', 'New Visitor problem', suggestion.title, 'suggestions', suggestion.id)), ...old.notifications] })), [mutate]);
 const comment = useCallback((id: string, text: string) => mutate(old => !text.trim() || old.frozen ? old : ({ ...old, comments: { ...old.comments, [id]: [...(old.comments[id] || []), { id: makeId('comment'), author: old.name, text: text.trim(), createdAt: new Date().toISOString() }] }, activity: [...old.activity, activityEvent(old.role, 'comment', id)], notifications: old.artworks.some(a => a.id === id) ? [localNotification('Visitor', 'comment', 'Local comment saved', 'A comment was added to your artwork on this device.', 'work', id), ...old.notifications] : old.notifications })), [mutate]);
 const appendMessage = useCallback((key: string, message: ChatMessage, fallback: ChatMessage[] = []) => mutate(old => old.frozen ? old : ({ ...old, messages: { ...old.messages, [key]: [...(old.messages[key] || fallback), message] }, activity: message.mine && message.attachment ? [...old.activity, activityEvent(old.role, 'share', message.attachment.itemId || 'attachment')] : old.activity, notifications: !message.mine && key !== 'coach' ? [localNotification(old.role, 'message', 'Prototype reply saved', 'An explicitly simulated conversation reply is available in your local inbox.', 'chat'), ...old.notifications] : old.notifications })), [mutate]);
 const shareToChat = useCallback((person: string, attachment: Attachment) => {
  const key = threadKey(data.role, person);
  appendMessage(key, { id: makeId('message'), mine: true, text: attachment.name, attachment, createdAt: new Date().toISOString() });
 }, [data.role, appendMessage]);
 return { record, saveStartup, deleteStartup, publishArtwork, publishSuggestion, comment, appendMessage, shareToChat };
}
