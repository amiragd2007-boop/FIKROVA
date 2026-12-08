import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Button, Chip } from '@/components/ui/Controls';
import { EmptyState } from '@/components/ui/Feedback';
import { DemoNotice } from '@/components/feature/Panels';
import { useAccount } from '@/hooks/useAccount';
import { useNotifications } from '@/hooks/useCommunity';
import { notificationIcons } from '@/services/notifications';
import { timeLabel } from '@/services/activity';
import { AppNotification } from '@/services/types';
export default function NotificationPage() {
 const { theme } = useAccount(); const notifications = useNotifications();
 const open = (item: AppNotification) => {
  notifications.read(item.id);
  if (item.section === 'feed') router.push('/(tabs)');
  else if (item.section === 'startups') router.push('/(tabs)/startups');
  else if (item.section === 'chat') router.push('/(tabs)/message');
  else router.push({ pathname: '/detail/[section]', params: { section: item.section } });
 };
 return <Screen tab title="Notification" subtitle={notifications.unread ? `${notifications.unread} unread updates` : 'You are all caught up.'}><DemoNotice>Local activity is stored on this device. EXAMPLE notifications demonstrate remote events; no live notifications are connected.</DemoNotice><View style={styles.filters}>{['All', 'Unread', 'Local activity'].map(filter => <Chip key={filter} label={filter} selected={notifications.filter === filter} onPress={() => notifications.setFilter(filter)}/>)}</View><FlatList data={notifications.items} scrollEnabled={false} keyExtractor={item => item.id} contentContainerStyle={styles.list} ListEmptyComponent={<EmptyState title="No updates here" description="New local activity appears as you explore and publish." kind="check"/>} renderItem={({ item }) => <View style={[styles.card, { backgroundColor: theme.surface, borderColor: item.read ? theme.border : theme.accent }]}><Pressable accessibilityRole="button" accessibilityLabel={`${item.read ? 'Read' : 'Unread'}: ${item.title}`} onPress={() => open(item)} style={({ pressed }) => [styles.notification, { opacity: pressed ? .65 : 1 }]}><View style={[styles.icon, { backgroundColor: theme.elevated }]}><Feather name={notificationIcons[item.kind]} size={21} color={item.read ? theme.text : theme.accent}/></View><View style={styles.content}><Text style={[styles.tag, { color: theme.text }]}>{item.demo ? 'EXAMPLE' : 'LOCAL ACTIVITY'} · {item.read ? 'READ' : 'UNREAD'}</Text><Text style={[styles.title, { color: theme.text }]}>{item.title}</Text><Text style={[styles.text, { color: theme.text }]}>{item.description}</Text><Text style={[styles.time, { color: theme.text }]}>{timeLabel(item.createdAt)}</Text></View></Pressable>{!item.read ? <Button title="Mark as read" secondary compact icon="check" onPress={() => notifications.read(item.id)}/> : null}</View>}/><Button title={notifications.unread ? 'Mark all as read' : 'All read'} disabled={!notifications.unread} secondary icon="check" onPress={notifications.readAll}/></Screen>;
}
const styles = StyleSheet.create({ filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, list: { gap: 16 }, card: { gap: 14, padding: 20, borderRadius: 22, borderWidth: 1 }, notification: { flexDirection: 'row', gap: 14 }, icon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }, content: { flex: 1, gap: 8 }, tag: { fontSize: 10, letterSpacing: 1 }, title: { fontSize: 17, fontWeight: '600', lineHeight: 23 }, text: { fontSize: 14, lineHeight: 23 }, time: { fontSize: 11 } });
