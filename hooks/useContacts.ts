import { useState } from 'react';
import { importDeviceContacts } from '@/services/contacts';
import { useAccount } from './useAccount';
export function useContacts() {
 const { data, update } = useAccount(); const [busy, setBusy] = useState(false); const [error, setError] = useState('');
 const toggle = async () => {
  if (busy) return; setError('');
  if (data.contactSync) { update({ contactSync: false, contacts: [] }); return; }
  setBusy(true);
  try { const contacts = await importDeviceContacts(); update({ contactSync: true, contacts }); }
  catch (e) { update({ contactSync: false }); setError(e instanceof Error ? e.message : 'Unable to access device contacts.'); }
  finally { setBusy(false); }
 };
 return { busy, error, toggle, count: data.contacts?.length || 0 };
}
