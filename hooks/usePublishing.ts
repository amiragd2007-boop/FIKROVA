import { useState } from 'react';
import { pickImage } from '@/services/messaging';
import { makeId } from '@/services/activity';
import { useAccount } from './useAccount';
import { useAppActions } from './useAppActions';
export function usePublishing() {
 const { data } = useAccount(); const { publishArtwork, publishSuggestion } = useAppActions();
 const [title, setTitle] = useState(''); const [description, setDescription] = useState(''); const [category, setCategory] = useState('Digital Art'); const [tags, setTags] = useState(''); const [image, setImage] = useState(''); const [error, setError] = useState(''); const [success, setSuccess] = useState('');
 const pick = async () => { try { const asset = await pickImage(); if (asset?.uri) { setImage(asset.uri); setError(''); } } catch (e) { setError(e instanceof Error ? e.message : 'Unable to select an image.'); } };
 const publish = (suggestion = false) => {
  if (data.frozen) { setError('Unfreeze your account in Settings before publishing.'); return; }
  if (!title.trim() || description.trim().length < 10) { setError('Add a title and a description with at least 10 characters.'); return; }
  if (!suggestion && !image) { setError('Upload an image before publishing artwork.'); return; }
  const id = makeId(suggestion ? 'suggestion' : 'artwork'); const createdAt = new Date().toISOString();
  if (suggestion) publishSuggestion({ id, title: title.trim(), description: description.trim(), category, author: data.name, createdAt });
  else publishArtwork({ id, title: title.trim(), creator: data.name, description: description.trim(), category, tags: tags.split(',').map(t => t.trim()).filter(Boolean), image, kind: data.artworks.length % 8, height: 220 + (data.artworks.length % 3) * 30, createdAt, owned: true });
  setSuccess(suggestion ? 'Published locally. Your problem is visible in Founder and Investor Suggestions.' : 'Published locally. Your artwork is in Work and the creative discovery feed.'); setTitle(''); setDescription(''); setTags(''); setImage(''); setError('');
 };
 return { title, description, category, tags, image, error, success, setTitle, setDescription, setCategory, setTags, pick, publish };
}
