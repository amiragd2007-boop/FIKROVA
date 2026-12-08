import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Illustration } from '@/components/ui/Illustration';
import { useAccount } from '@/hooks/useAccount';
import { people } from '@/services/catalog';
export default function MessagesPage() {
 const { data, theme } = useAccount();
 return <Screen tab title="Message" subtitle="Good conversations open new possibilities."><View style={[styles.banner, { backgroundColor: theme.surface }]}><Feather name="message-circle" size={18} color={theme.text}/><Text style={[styles.bannerText, { color: theme.subtle }]}>Demo inbox · Messages stay on this device.</Text></View><FlatList data={people.slice(0, 4)} scrollEnabled={false} keyExtractor={item => item.id} contentContainerStyle={styles.list} renderItem={({ item }) => { const messages = data.messages[item.id] || []; return <Pressable onPress={() => router.push({ pathname: '/detail/chat', params: { person: item.id } })} style={({ pressed }) => [styles.row, { backgroundColor: theme.surface, borderColor: theme.border, opacity: pressed ? .7 : 1 }]}><View style={[styles.avatar, { backgroundColor: theme.elevated }]}><Illustration kind={item.role.toLowerCase()} size={58}/></View><View style={styles.info}><Text style={[styles.name, { color: theme.text }]}>{item.name}</Text><Text numberOfLines={1} style={[styles.preview, { color: theme.subtle }]}>{messages.length ? messages[messages.length - 1].text : `Connect with ${item.name.split(' ')[0]} · ${item.role}`}</Text></View><Feather name="chevron-right" size={18} color={theme.subtle}/></Pressable>; }}/></Screen>;
}
const styles = StyleSheet.create({ banner: { flexDirection: 'row', gap: 10, borderRadius: 16, padding: 16, alignItems: 'center' }, bannerText: { fontSize: 13, flex: 1, lineHeight: 21 }, list: { gap: 12 }, row: { borderRadius: 22, borderWidth: 1, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }, avatar: { width: 60, height: 60, borderRadius: 20 }, info: { flex: 1, gap: 6 }, name: { fontSize: 17, fontWeight: '600' }, preview: { fontSize: 13 } });
