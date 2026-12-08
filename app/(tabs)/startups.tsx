import { FlatList, StyleSheet, Text, View } from 'react-native';
import { router, Redirect } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { StartupCard } from '@/components/feature/Startups';
import { DemoNotice } from '@/components/feature/Panels';
import { Button, IconButton } from '@/components/ui/Controls';
import { EmptyState } from '@/components/ui/Feedback';
import { useAccount } from '@/hooks/useAccount';
export default function StartupsPage() {
 const { data, theme } = useAccount(); if (data.role === 'Visitor') return <Redirect href="/(tabs)"/>;
 return <Screen tab title="Startups" subtitle="Your projects. A clear public story." leftAction={<IconButton name="plus" label="Add startup" onPress={() => router.push('/startup-editor')}/>}><View style={styles.heading}><Text style={[styles.overline, { color: theme.text }]}>YOUR STARTUPS · {data.startups.length} PROJECTS</Text><Button title="Discover startup summaries" secondary compact icon="compass" onPress={() => router.push('/detail/discover')}/></View><DemoNotice>Only short summaries are public. Publishing and investor discovery work locally across roles; no remote accounts are connected.</DemoNotice><FlatList data={data.startups} scrollEnabled={false} keyExtractor={item => item.id} contentContainerStyle={styles.list} ListEmptyComponent={<EmptyState title="Your first startup starts here" description="Tap the + at the upper-left to publish your idea summary. Setup preferences are not automatically published." kind="founder"/>} renderItem={({ item }) => <StartupCard item={item} owned/>}/></Screen>;
}
const styles = StyleSheet.create({ heading: { gap: 16 }, overline: { fontSize: 11, letterSpacing: 1.4 }, list: { gap: 18 } });
