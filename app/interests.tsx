import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Controls';
import { useAccount } from '@/hooks/useAccount';
import { interests } from '@/services/catalog';
import { brand } from '@/constants/theme';
const icons: (keyof typeof Feather.glyphMap)[] = ['pen-tool', 'box', 'scissors', 'layout', 'home', 'camera', 'cpu', 'edit-3', 'image', 'tool', 'eye', 'zap'];
export default function InterestsPage() {
 const { data, theme, update, t } = useAccount(); const [selected, setSelected] = useState(data.interests);
 return <Screen title="What inspires you?" subtitle="Select your interests to shape your creative feed." settings={false} back={data.interests.length > 0}><Text style={[styles.overline, { color: theme.subtle }]}>{selected.length} SELECTED · CHOOSE MORE THAN ONE</Text><FlatList data={interests} numColumns={2} scrollEnabled={false} keyExtractor={item => item} columnWrapperStyle={styles.row} contentContainerStyle={styles.grid} renderItem={({ item, index }) => { const active = selected.includes(item); return <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: active }} onPress={() => setSelected(old => old.includes(item) ? old.filter(value => value !== item) : [...old, item])} style={({ pressed }) => [styles.card, { backgroundColor: active ? brand.gold : theme.surface, borderColor: active ? brand.gold : theme.border, opacity: pressed ? .7 : 1, transform: [{ scale: pressed ? .97 : 1 }] }]}><View style={styles.cardTop}><Feather name={icons[index]} size={27} color={active ? brand.indigo : theme.text}/>{active ? <Feather name="check-circle" size={18} color={brand.indigo}/> : null}</View><Text style={[styles.title, { color: active ? brand.indigo : theme.text }]}>{t(item)}</Text></Pressable>; }}/><Button title="Continue" disabled={!selected.length} onPress={() => { update({ interests: selected }); router.replace('/(tabs)'); }} icon="arrow-right"/></Screen>;
}
const styles = StyleSheet.create({ overline: { fontSize: 11, letterSpacing: 1.5, fontWeight: '600' }, row: { gap: 12 }, grid: { gap: 12 }, card: { flex: 1, minHeight: 116, padding: 18, borderRadius: 22, borderWidth: 1, gap: 16 }, cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, title: { fontSize: 16, fontWeight: '600', lineHeight: 22 } });
