import { useState } from 'react';
import { Linking } from 'react-native';
import { Attachment } from '@/services/types';
import { useRouter } from 'expo-router';
export function useAttachmentOpen() {
 const router = useRouter(); const [error, setError] = useState('');
 const open = async (attachment: Attachment) => {
  setError('');
  if (attachment.type === 'artwork' && attachment.itemId) { router.push({ pathname: '/artwork/[id]', params: { id: attachment.itemId } }); return; }
  if (attachment.type === 'startup' && attachment.itemId) { router.push({ pathname: '/detail/startup', params: { project: attachment.itemId } }); return; }
  if (!attachment.uri) { setError('This attachment is unavailable.'); return; }
  try { await Linking.openURL(attachment.uri); } catch { setError('This device cannot open the cached file. It may have expired; ask the sender to select it again.'); }
 };
 return { open, error };
}
