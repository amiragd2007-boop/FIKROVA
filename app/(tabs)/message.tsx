import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Illustration } from '@/components/ui/Illustration';
import { EmptyState } from '@/components/ui/Feedback';
import { Field } from '@/components/ui/Controls';
import { DemoNotice } from '@/components/feature/Panels';
import { useAccount } from '@/hooks/useAccount';
import { useInbox } from '@/hooks/useCommunity';
import { timeLabel } from '@/services/activity';
export default function MessagesPage() {
 const { data, theme } = useAccount(); const { items, query, setQuery } = useInbox();
 return <Screen tab title="Message" subtitle={data.role === 'Founder' ? 'Discuss your idea with investors.' : data.role === 'Investor' ? 'Connect with founders and review their summaries.' : 'Share creativity with your circle.'}><View style={[styles.banner, { backgroundColor: theme.surface }]}><Feather name="message-circle" size={18} color={theme.text}/><Text style={[styles.bannerText, { color: theme.text }]}>Local prototype inbox · No messages are delivered.</Text></View><Field label="Search conversations" value={query} onChangeText={setQuery} placeholder="Search by name"/><DemoNotice>Suggested contacts are sample profiles, not incoming messages. Open a conversation to preview private sharing.</DemoNotice><FlatList data={items} scrollEnabled={false} keyExtractor={item => item.id} contentContainerStyle={styles.list} ListEmptyComponent={<EmptyState title="No conversations match" description="Try a different name." kind="search"/>} renderItem={({ item }) => <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/detail/chat', params: { person: item.id } })} style={({ pressed }) => [styles.row, { backgroundColor: theme.surface, borderColor: theme.border, opacity: pressed ? .7 : 1 }]}><View style={[styles.avatar, { backgroundColor: theme.elevated }]}><Illustration kind={item.role.toLowerCase()} size={58}/></View><View style={styles.info}><View style={styles.top}><Text style={[styles.name, { color: theme.text }]}>{item.name}</Text><Text style={[styles.time, { color: theme.text }]}>{item.last ? timeLabel(item.last.createdAt) : 'Sample'}</Text></View><Text numberOfLines={2} style={[styles.preview, { color: theme.text }]}>{item.last ? item.last.text || item.last.attachment?.name : `${item.title} · Start a conversation`}</Text></View><Feather name="chevron-right" size={18} color={theme.text}/></Pressable>}/></Screen>;
}
const styles = StyleSheet.create({ banner: { flexDirection: 'row', gap: 10, borderRadius: 16, padding: 16, alignItems: 'center' }, bannerText: { fontSize: 13, flex: 1, lineHeight: 21 }, list: { gap: 12 }, row: { borderRadius: 22, borderWidth: 1, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }, avatar: { width: 60, height: 60, borderRadius: 20 }, info: { flex: 1, gap: 6 }, top: { gap: 4 }, name: { fontSize: 17, fontWeight: '600' }, preview: { fontSize: 13, lineHeight: 21 }, time: { fontSize: 10, lineHeight: 17 } });
