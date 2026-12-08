import { Modal, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useAccount } from '@/hooks/useAccount';
import { Button } from './Controls';
import { spacing, radii } from '@/constants/theme';
interface BrandDialogProps { visible: boolean; title: string; description: string; confirmLabel: string; onConfirm: () => void; onCancel: () => void; icon?: keyof typeof Feather.glyphMap }
export function BrandDialog({ visible, title, description, confirmLabel, onConfirm, onCancel, icon = 'alert-circle' }: BrandDialogProps) {
 const { theme, t } = useAccount();
 return <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}><SafeAreaView style={[styles.backdrop, { backgroundColor: theme.overlay }]}><View accessibilityViewIsModal style={[styles.card, { backgroundColor: theme.background, borderColor: theme.border }]}><Feather name={icon} size={32} color={theme.text}/><Text style={[styles.title, { color: theme.text }]}>{t(title)}</Text><Text style={[styles.body, { color: theme.text }]}>{t(description)}</Text><Button title={confirmLabel} onPress={onConfirm}/><Button title="Cancel" secondary onPress={onCancel}/></View></SafeAreaView></Modal>;
}
const styles = StyleSheet.create({ backdrop: { flex: 1, justifyContent: 'center', padding: spacing.lg }, card: { padding: spacing.lg, borderRadius: radii.lg, borderWidth: 1, gap: spacing.md, maxWidth: 460, width: '100%', alignSelf: 'center' }, title: { fontSize: 25, fontWeight: '700', lineHeight: 32 }, body: { fontSize: 16, lineHeight: 27 } });
