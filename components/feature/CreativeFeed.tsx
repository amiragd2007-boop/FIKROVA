import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAccount } from '@/hooks/useAccount';
import { artworks } from '@/services/catalog';
import { Artwork } from '@/services/types';
import { artworkUri } from '@/services/illustrations';
import { brandedImage } from '@/services/duotone';
import { EmptyState } from '@/components/ui/Feedback';
import { Chip, Field, IconButton } from '@/components/ui/Controls';
interface MasonryProps { items: Artwork[]; empty?: string }
const ArtCard = memo(function ArtCard({ item }: { item: Artwork }) {
 const { theme, data, toggle } = useAccount();
 return <View style={styles.artCard}><Pressable accessibilityRole="button" accessibilityLabel={`Open ${item.title}`} onPress={() => router.push({ pathname: '/artwork/[id]', params: { id: item.id } })} style={({ pressed }) => [{ opacity: pressed ? .8 : 1, transform: [{ scale: pressed ? .98 : 1 }] }]}><Image source={{ uri: item.image ? brandedImage(item.image) : artworkUri(item.kind) }} contentFit="cover" transition={250} style={[styles.image, { height: item.height, backgroundColor: theme.surface }]} /><View style={[styles.category, { backgroundColor: theme.background }]}><Text style={[styles.categoryText, { color: theme.text }]}>{item.category}</Text></View></Pressable><View style={styles.artTitleRow}><View style={{ flex: 1 }}><Text style={[styles.artTitle, { color: theme.text }]}>{item.title}</Text><Text style={[styles.creator, { color: theme.subtle }]}>{item.creator}</Text></View><Pressable accessibilityLabel="Save artwork" hitSlop={8} onPress={() => toggle('saved', item.id)} style={({ pressed }) => [styles.save, { opacity: pressed ? .5 : 1 }]}><Feather name="bookmark" size={18} color={data.saved.includes(item.id) ? theme.accent : theme.text}/></Pressable></View></View>;
});
export function Masonry({ items, empty = 'Your collection is waiting for its first spark.' }: MasonryProps) {
 const columns = useMemo(() => [items.filter((_, index) => index % 2 === 0), items.filter((_, index) => index % 2 === 1)], [items]);
 if (!items.length) return <EmptyState title="A collection of possibilities" description={empty} kind="bookmark"/>;
 return <View style={styles.columns}><FlatList data={columns[0]} keyExtractor={item => item.id} renderItem={({ item }) => <ArtCard item={item}/>} scrollEnabled={false} style={styles.column}/><FlatList data={columns[1]} keyExtractor={item => item.id} renderItem={({ item }) => <ArtCard item={item}/>} scrollEnabled={false} style={styles.column}/></View>;
}
interface CreativeFeedProps { compact?: boolean }
export function CreativeFeed({ compact = false }: CreativeFeedProps) {
 const { data, theme, t } = useAccount(); const [tab, setTab] = useState('Explore'); const [searching, setSearching] = useState(false); const [query, setQuery] = useState('');
 const expansion = useRef(new Animated.Value(0)).current;
 useEffect(() => { const animation = Animated.timing(expansion, { toValue: searching ? 1 : 0, duration: 220, useNativeDriver: false }); animation.start(); return () => animation.stop(); }, [searching, expansion]);
 const items = useMemo(() => {
  let all = [...data.artworks, ...artworks];
  if (tab === 'For You') all = all.filter(item => data.interests.includes(item.category));
  if (tab === 'Following') all = all.filter(item => data.following.includes(item.creator));
  if (query.trim()) all = all.filter(item => `${item.title} ${item.category} ${item.tags.join(' ')} ${item.creator}`.toLowerCase().includes(query.toLowerCase()));
  return all;
 }, [data.artworks, data.following, data.interests, tab, query]);
 return <View style={styles.feed}><View style={styles.tabs}><View style={styles.tabLabels}><Chip label="Explore" selected={tab === 'Explore'} onPress={() => setTab('Explore')}/><Chip label="For You" selected={tab === 'For You'} onPress={() => setTab('For You')}/><Chip label="Following" selected={tab === 'Following'} onPress={() => setTab('Following')}/></View><IconButton name={searching ? 'x' : 'search'} label="Search" onPress={() => { setSearching(!searching); setQuery(''); }}/></View><Animated.View pointerEvents={searching ? 'auto' : 'none'} importantForAccessibility={searching ? 'auto' : 'no-hide-descendants'} style={{ height: expansion.interpolate({ inputRange: [0, 1], outputRange: [0, 90] }), opacity: expansion, overflow: 'hidden' }}>{searching ? <Field label="Search" placeholder="Artwork, creators, or projects" value={query} onChangeText={setQuery} autoFocus/> : null}</Animated.View><View style={styles.feedHeading}><Text style={[styles.overline, { color: theme.subtle }]}>{t(tab).toUpperCase()} · {items.length} CREATIVE WORKS</Text><Text style={[styles.feedTitle, { color: theme.text }]}>{tab === 'For You' ? 'Inspired by your interests.' : tab === 'Following' ? 'From your creative circle.' : 'Ideas worth getting lost in.'}</Text></View><Masonry items={compact ? items.slice(0, 6) : items} empty={tab === 'Following' ? 'Follow creators in Discover to fill your creative circle.' : tab === 'For You' ? 'Select more interests in Settings to discover new inspiration.' : 'No artwork matches your search.'}/></View>;
}
const styles = StyleSheet.create({ feed: { gap: 20 }, tabs: { gap: 12, flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }, tabLabels: { flexDirection: 'row', flex: 1, gap: 6, flexWrap: 'wrap' }, feedHeading: { gap: 8 }, overline: { fontSize: 11, fontWeight: '600', letterSpacing: 1.5 }, feedTitle: { fontSize: 23, fontWeight: '600', letterSpacing: -.6 }, columns: { flexDirection: 'row', gap: 14 }, column: { flex: 1 }, artCard: { marginBottom: 24 }, image: { width: '100%', borderRadius: 20 }, category: { position: 'absolute', left: 10, bottom: 10, borderRadius: 12, padding: 7 }, categoryText: { fontSize: 10, fontWeight: '600' }, artTitleRow: { flexDirection: 'row', gap: 6, alignItems: 'center', paddingTop: 10 }, artTitle: { fontSize: 14, fontWeight: '600', lineHeight: 20 }, creator: { fontSize: 12, lineHeight: 20, marginTop: 3 }, save: { width: 36, height: 44, alignItems: 'center', justifyContent: 'center' }, empty: { fontSize: 16, lineHeight: 26, paddingVertical: 32 } });
