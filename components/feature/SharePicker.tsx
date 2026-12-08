import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAccount } from '@/hooks/useAccount';
import { useInbox } from '@/hooks/useCommunity';
import { useAppActions } from '@/hooks/useAppActions';
import { Attachment } from '@/services/types';
import { Illustration } from '@/components/ui/Illustration';
import { Button } from '@/components/ui/Controls';
import { spacing, radii } from '@/constants/theme';
interface SharePickerProps { visible: boolean; attachment: Attachment; onClose: () => void }
export function SharePicker({ visible, attachment, onClose }: SharePickerProps) {
 const { theme } = useAccount(); const { items } = useInbox(); const { shareToChat } = useAppActions();
 return <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}><SafeAreaView style={[styles.backdrop, { backgroundColor: theme.overlay }]}><View style={[styles.panel, { backgroundColor: theme.background, borderColor: theme.border }]}><Text style={[styles.title, { color: theme.text }]}>Share in a conversation</Text><Text style={[styles.body, { color: theme.text }]}>Choose a sample contact. Sharing is saved locally, not delivered.</Text><FlatList data={items} keyExtractor={item => item.id} renderItem={({ item }) => <Pressable accessibilityRole="button" onPress={() => { shareToChat(item.id, attachment); onClose(); router.push({ pathname: '/detail/chat', params: { person: item.id } }); }} style={({ pressed }) => [styles.contact, { borderColor: theme.border, opacity: pressed ? .6 : 1 }]}><Illustration kind={item.role.toLowerCase()} size={56}/><Text style={[styles.body, { color: theme.text }]}>{item.name}</Text></Pressable>}/><Button title="Cancel" secondary onPress={onClose}/></View></SafeAreaView></Modal>;
}
const styles = StyleSheet.create({ backdrop: { flex: 1, justifyContent: 'center', padding: spacing.lg }, panel: { padding: spacing.lg, borderRadius: radii.lg, borderWidth: 1, maxWidth: 460, width: '100%', alignSelf: 'center', gap: spacing.md, height: 460 }, title: { fontSize: 22, fontWeight: '700' }, body: { fontSize: 16, lineHeight: 26 }, contact: { minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderBottomWidth: 1 } });
