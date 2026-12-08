import { memo, useRef } from 'react';
import { Animated, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAccount } from '@/hooks/useAccount';
import { useDimensions } from '@/hooks/useDimensions';
import { Illustration } from '@/components/ui/Illustration';
import { brand, alpha } from '@/constants/theme';
interface Service { id: string; title: string; description: string; art: string; tag?: string }
interface ServiceGridProps { items: Service[] }
const ServiceCard = memo(function ServiceCard({ item }: { item: Service }) {
 const { theme, t } = useAccount(); const { width } = useDimensions(); const artSize = Math.max(64, Math.min(126, (Math.min(width, 960) - 62) / 2 - 32));
 const scale = useRef(new Animated.Value(1)).current;
 const ref = useRef<View>(null);
 const open = () => { if (!ref.current) { router.push({ pathname: '/detail/[section]', params: { section: item.id } }); return; } ref.current.measureInWindow((x, y, w, h) => { Animated.timing(scale, { toValue: 1.06, duration: 130, useNativeDriver: true }).start(() => { scale.setValue(1); router.push({ pathname: '/detail/[section]', params: { section: item.id, x: String(x), y: String(y), w: String(w), h: String(h) } }); }); }); };
 return <Animated.View ref={ref} style={[styles.wrapper, { transform: [{ scale }] }]}><Pressable accessibilityRole="button" accessibilityLabel={t(item.title)} onPress={open} style={({ pressed }) => [styles.card, { backgroundColor: theme.surface, borderColor: theme.border, opacity: pressed ? .8 : 1, shadowColor: brand.violet }]}><View style={styles.art}><Illustration kind={item.art} size={artSize}/><View style={[styles.arrow, { backgroundColor: alpha(brand.gold, .12) }]}><Feather name="arrow-up-right" color={theme.text} size={15}/></View></View><Text style={[styles.title, { color: theme.text }]}>{t(item.title)}</Text><Text numberOfLines={2} style={[styles.description, { color: theme.subtle }]}>{t(item.description)}</Text></Pressable></Animated.View>;
});
export function ServiceGrid({ items }: ServiceGridProps) { return <FlatList data={items} renderItem={({ item }) => <ServiceCard item={item}/>} numColumns={2} scrollEnabled={false} keyExtractor={item => item.id} columnWrapperStyle={styles.row} contentContainerStyle={styles.grid} />; }
const styles = StyleSheet.create({ grid: { gap: 14 }, row: { gap: 14 }, wrapper: { flex: 1, maxWidth: '50%' }, card: { borderRadius: 24, borderWidth: 1, padding: 16, minHeight: 224, shadowOffset: { width: 0, height: 6 }, shadowOpacity: .12, shadowRadius: 12, elevation: 2 }, art: { alignItems: 'center', height: 132, justifyContent: 'center', marginTop: -8, marginBottom: 8 }, arrow: { position: 'absolute', right: -4, top: 2, width: 25, height: 25, borderRadius: 13, alignItems: 'center', justifyContent: 'center' }, title: { fontSize: 18, fontWeight: '700', letterSpacing: -.4, marginBottom: 6 }, description: { fontSize: 14, lineHeight: 22 } });
