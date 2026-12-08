import { useState } from 'react';
import { router } from 'expo-router';
import { StartupDraft, validateStartup } from '@/services/startups';
import { makeId } from '@/services/activity';
import { useAccount } from './useAccount';
import { useAppActions } from './useAppActions';
export function useStartupEditor(id?: string) {
 const { data } = useAccount(); const { saveStartup } = useAppActions(); const existing = data.startups.find(s => s.id === id);
 const [draft, setDraft] = useState<StartupDraft>({ name: existing?.name || '', summary: existing?.summary || '', industry: existing?.industry || data.industry, stage: existing?.stage || data.stage, teamSize: existing?.teamSize || 1, funding: existing?.funding || data.funding, location: existing?.location || '', website: existing?.website || '' });
 const [team, setTeam] = useState(String(draft.teamSize)); const [error, setError] = useState(''); const [success, setSuccess] = useState(false);
 const change = (field: Exclude<keyof StartupDraft, 'teamSize'>, value: string) => { setError(''); setDraft(old => ({ ...old, [field]: value })); };
 const publish = () => {
  if (data.frozen) { setError('Unfreeze your account in Settings before publishing.'); return; }
  const final = { ...draft, name: draft.name.trim(), summary: draft.summary.trim(), funding: draft.funding.trim(), teamSize: Number(team), website: draft.website.trim(), location: draft.location.trim() };
  const validation = validateStartup(final); if (validation) { setError(validation); return; }
  if (id && !existing) { setError('This startup no longer exists.'); return; }
  saveStartup({ ...final, id: existing?.id || makeId('startup'), createdAt: existing?.createdAt || new Date().toISOString(), ownerName: data.name, ownerRole: data.role });
  setSuccess(true);
 };
 const done = () => router.replace('/(tabs)/startups');
 return { draft, team, setTeam, change, error, success, publish, done, existing };
}
