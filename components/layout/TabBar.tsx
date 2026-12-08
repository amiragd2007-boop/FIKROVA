import { useEffect, useRef } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAccount } from '@/hooks/useAccount';
import { alpha, brand } from '@/constants/theme';
const icons: Record<string, keyof typeof Feather.glyphMap> = { index: 'home', profile: 'user', message: 'message-circle', startups: 'briefcase', notification: 'bell' };
function NavIcon({ active, icon, color }: { active: boolean; icon: keyof typeof Feather.glyphMap; color: string }) {
 const scale = useRef(new Animated.Value(1)).current;
 useEffect(() => { Animated.spring(scale, { toValue: active ? 1.08 : 1, friction: 8, useNativeDriver: true }).start(); }, [active, scale]);
 return <Animated.View style={[styles.iconWrap, { backgroundColor: active ? alpha(brand.gold, .13) : alpha(brand.gold, 0), shadowColor: brand.gold, shadowOpacity: active ? .32 : 0, shadowRadius: 10, shadowOffset: { width: 0, height: 0 }, transform: [{ scale }] }]}><Feather name={icon} size={22} color={color}/></Animated.View>;
}
export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
 const { theme, data, t } = useAccount(); const insets = useSafeAreaInsets();
 const visible = state.routes.filter(route => data.role !== 'Visitor' || route.name !== 'startups');
 return <View style={[styles.bar, { backgroundColor: theme.background, borderTopColor: theme.border, height: Platform.OS === 'web' ? 76 : insets.bottom + 68, paddingBottom: Platform.OS === 'web' ? 8 : insets.bottom + 8 }]}>{visible.map(route => { const index = state.routes.indexOf(route); const active = state.index === index; const title = String(descriptors[route.key].options.title || route.name); return <Pressable key={route.key} accessibilityRole="tab" accessibilityState={{ selected: active }} accessibilityLabel={t(title)} onPress={() => { const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true }); if (!active && !event.defaultPrevented) navigation.navigate(route.name); }} style={({ pressed }) => [styles.tab, { opacity: pressed ? .6 : 1 }]}><NavIcon active={active} icon={icons[route.name]} color={active ? brand.gold : theme.subtle}/><Text numberOfLines={1} style={[styles.label, { color: active ? theme.text : theme.subtle, fontWeight: active ? '600' : '400' }]}>{t(title)}</Text></Pressable>; })}</View>;
}
const styles = StyleSheet.create({ bar: { flexDirection: 'row', borderTopWidth: 1, paddingHorizontal: 16, paddingTop: 8 }, tab: { flex: 1, minHeight: 48, alignItems: 'center', justifyContent: 'center', gap: 3 }, iconWrap: { width: 43, height: 33, borderRadius: 15, alignItems: 'center', justifyContent: 'center' }, label: { fontSize: 10, letterSpacing: .15 } });
