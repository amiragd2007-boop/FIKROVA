import { ReactNode } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAccount } from '@/hooks/useAccount';
import { IconButton } from '@/components/ui/Controls';
interface ScreenProps { children: ReactNode; title?: string; subtitle?: string; back?: boolean; settings?: boolean; scroll?: boolean; tab?: boolean; right?: ReactNode }
export function Header({ title, subtitle, back = false, settings = true, right }: Omit<ScreenProps, 'children'>) {
 const { theme, t, rtl } = useAccount();
 return <View style={styles.header}><View style={styles.headerRow}><View style={styles.left}>{settings ? <IconButton name="settings" label="Settings" onPress={() => router.push('/settings')} /> : null}{back ? <IconButton name="arrow-left" label="Back" onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)')} /> : null}</View><Text style={[styles.wordmark, { color: theme.text }]}>FIKROVA<Text style={{ color: theme.violet }}>.</Text></Text>{right || <View style={styles.placeholder}/>}</View>{title ? <Text style={[styles.title, { color: theme.text, textAlign: rtl ? 'right' : 'left' }]}>{t(title)}</Text> : null}{subtitle ? <Text style={[styles.subtitle, { color: theme.subtle, textAlign: rtl ? 'right' : 'left' }]}>{t(subtitle)}</Text> : null}</View>;
}
export function Screen({ children, title, subtitle, back, settings, scroll = true, tab = false, right }: ScreenProps) {
 const { theme, storageError, data } = useAccount();
 const body = <View style={styles.content}><Header title={title} subtitle={subtitle} back={back} settings={settings} right={right}/>{storageError ? <Text style={[styles.notice, { color: theme.text }]}>{storageError}</Text> : null}{data.frozen ? <Text style={[styles.notice, { color: theme.text }]}>Account frozen locally · Unfreeze in Settings to resume.</Text> : null}{children}<View style={{ height: 24 }}/></View>;
 return <SafeAreaView edges={tab ? ['top'] : ['top', 'bottom']} style={[styles.safe, { backgroundColor: theme.background }]}><KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.safe}>{scroll ? <FlatList data={[0]} renderItem={() => body} keyExtractor={() => 'screen'} style={styles.safe} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent} /> : body}</KeyboardAvoidingView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1 }, scrollContent: { flexGrow: 1 }, content: { width: '100%', maxWidth: 960, alignSelf: 'center', paddingHorizontal: 24, gap: 24 }, header: { gap: 12, paddingTop: 12 }, headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }, left: { flexDirection: 'row', gap: 8 }, wordmark: { fontSize: 18, letterSpacing: 3, fontWeight: '800' }, placeholder: { width: 48 }, title: { fontSize: 30, lineHeight: 38, fontWeight: '700', letterSpacing: -.8 }, subtitle: { fontSize: 16, lineHeight: 26 }, notice: { fontSize: 14, lineHeight: 22 } });
