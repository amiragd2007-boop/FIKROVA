import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAccount } from '@/hooks/useAccount';
interface PanelProps { children: ReactNode; title?: string; subtitle?: string }
export function Panel({ children, title, subtitle }: PanelProps) { const { theme, t } = useAccount(); return <View style={[styles.panel, { backgroundColor: theme.surface, borderColor: theme.border }]}>{title ? <Text style={[styles.title, { color: theme.text }]}>{t(title)}</Text> : null}{subtitle ? <Text style={[styles.subtitle, { color: theme.subtle }]}>{subtitle}</Text> : null}{children}</View>; }
export function DemoNotice({ children = 'Sample content · Interactions are saved on this device.' }: { children?: ReactNode }) { const { theme } = useAccount(); return <Text style={[styles.notice, { color: theme.subtle }]}>{children}</Text>; }
const styles = StyleSheet.create({ panel: { padding: 24, borderRadius: 26, borderWidth: 1, gap: 16 }, title: { fontSize: 22, fontWeight: '700', letterSpacing: -.4 }, subtitle: { fontSize: 16, lineHeight: 26 }, notice: { fontSize: 12, lineHeight: 21, letterSpacing: .2 } });
