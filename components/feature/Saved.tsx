import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useAccount } from '@/hooks/useAccount';
import { artworks, jobs, seedSuggestions } from '@/services/catalog';
import { Button, Chip } from '@/components/ui/Controls';
import { Illustration } from '@/components/ui/Illustration';
import { Masonry } from './CreativeFeed';
import { Panel } from './Panels';
export function Saved() {
 const { data, theme, toggle } = useAccount(); const [category, setCategory] = useState('Saved Problems');
 if (data.role === 'Visitor') return <View style={styles.container}><Masonry items={[...data.artworks, ...artworks].filter(item => data.saved.includes(item.id))} empty="Save artwork from Explore to build your own inspiration collection."/></View>;
 const problems = [...data.suggestions, ...seedSuggestions].filter(item => data.saved.includes(item.id)); const savedJobs = jobs.filter(item => data.saved.includes(item.id)); const ideas = [{ id: 'own', title: data.project, description: data.industry }, { id: 'canvas', title: 'Canvas Collective', description: 'A new independent creative economy.' }, { id: 'roomly', title: 'Roomly', description: 'Thoughtful spaces for modern life.' }].filter(item => data.saved.includes(item.id));
 const items = category === 'Saved Problems' ? problems : category === 'Saved Job Opportunities' ? savedJobs.map(j => ({ id: j.id, title: j.title, description: `${j.company} · ${j.type} · ${j.salary}` })) : ideas;
 return <View style={styles.container}><View style={styles.tabs}>{['Saved Problems', 'Saved Job Opportunities', 'Saved Startup Ideas'].map(item => <Chip key={item} label={item} selected={category === item} onPress={() => setCategory(item)}/>)}</View><Text style={[styles.title, { color: theme.text }]}>{category} · {items.length}</Text><FlatList data={items} scrollEnabled={false} keyExtractor={item => item.id} contentContainerStyle={styles.list} ListEmptyComponent={<View style={styles.empty}><Illustration kind="bookmark" size={150}/><Text style={[styles.body, { color: theme.subtle }]}>A place for the possibilities you want to return to.</Text><Button title={category === 'Saved Problems' ? 'Explore problems' : category === 'Saved Job Opportunities' ? 'Explore jobs' : 'Explore startups'} secondary onPress={() => router.push(category === 'Saved Problems' ? '/detail/suggestions' : category === 'Saved Job Opportunities' ? '/detail/jobs' : '/(tabs)/startups')}/></View>} renderItem={({ item }) => <Panel title={item.title}><Text style={[styles.body, { color: theme.subtle }]}>{item.description}</Text><Button title="Remove from saved" secondary compact icon="bookmark" onPress={() => toggle('saved', item.id)}/></Panel>}/></View>;
}
const styles = StyleSheet.create({ container: { gap: 20 }, tabs: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' }, title: { fontSize: 22, fontWeight: '600' }, list: { gap: 16 }, empty: { alignItems: 'center', gap: 20, paddingVertical: 24 }, body: { fontSize: 16, lineHeight: 27 } });
