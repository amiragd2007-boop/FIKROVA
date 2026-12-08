import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { useAccount } from './useAccount';
export function usePublishing() {
 const { data, update } = useAccount(); const [title, setTitle] = useState(''); const [description, setDescription] = useState(''); const [category, setCategory] = useState('Digital Art'); const [tags, setTags] = useState(''); const [image, setImage] = useState(''); const [error, setError] = useState(''); const [success, setSuccess] = useState('');
 const pick = async () => {
  try { const permission = await ImagePicker.requestMediaLibraryPermissionsAsync(); if (!permission.granted) { setError('Photo access is needed to choose artwork. You can also publish a brand study.'); return; }
   const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, quality: .6, base64: true });
   if (!result.canceled && result.assets[0]) { const asset = result.assets[0]; setImage(asset.base64 ? `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}` : asset.uri); setError(''); }
  } catch { setError('The image picker is unavailable. Try another device or publish a brand study.'); }
 };
 const publish = (suggestion = false) => {
  if (data.frozen) { setError('Unfreeze your account in Settings before publishing.'); return; }
  if (!title.trim() || description.trim().length < 10) { setError('Add a title and a description with at least 10 characters.'); return; }
  const id = `${suggestion ? 's' : 'a'}-${Date.now()}`;
  if (suggestion) update({ suggestions: [{ id, title: title.trim(), description: description.trim(), category, author: data.name }, ...data.suggestions] });
  else update({ artworks: [{ id, title: title.trim(), creator: data.name, description: description.trim(), category, tags: tags.split(',').map(t => t.trim()).filter(Boolean), image: image || undefined, kind: data.artworks.length % 8, height: 220 + (data.artworks.length % 3) * 30 }, ...data.artworks] });
  setSuccess(suggestion ? 'Your problem is published locally. Switch to Founder to explore it in Suggestions.' : 'Your artwork is published to your Work collection and the creative feed.'); setTitle(''); setDescription(''); setTags(''); setImage(''); setError('');
 };
 return { title, description, category, tags, image, error, success, setTitle, setDescription, setCategory, setTags, pick, publish };
}
