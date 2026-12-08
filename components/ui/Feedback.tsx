import { memo, useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAccount } from '@/hooks/useAccount';
import { spacing, radii } from '@/constants/theme';
import { Illustration } from './Illustration';
interface EmptyProps { title: string; description?: string; kind?: string }
export const EmptyState = memo(function EmptyState({ title, description, kind = 'bookmark' }: EmptyProps) {
 const { theme, t } = useAccount();
 return <View style={styles.empty}><Illustration kind={kind} size={140}/><Text style={[styles.title, { color: theme.text }]}>{t(title)}</Text>{description ? <Text style={[styles.body, { color: theme.subtle }]}>{t(description)}</Text> : null}</View>;
});
interface SuccessProps { message: string }
export function SuccessState({ message }: SuccessProps) {
 const { theme } = useAccount(); const motion = useRef(new Animated.Value(0)).current;
 useEffect(() => { const anim = Animated.timing(motion, { toValue: 1, duration: 260, useNativeDriver: true }); anim.start(); return () => anim.stop(); }, [motion, message]);
 return <Animated.View accessibilityRole="alert" style={[styles.success, { borderColor: theme.accent, backgroundColor: theme.surface, opacity: motion, transform: [{ scale: motion.interpolate({ inputRange: [0, 1], outputRange: [.94, 1] }) }] }]}><Feather name="check-circle" size={28} color={theme.accent}/><Text style={[styles.body, { color: theme.text, flex: 1 }]}>{message}</Text></Animated.View>;
}
export function Skeleton() {
 const { theme } = useAccount(); const opacity = useRef(new Animated.Value(.25)).current;
 useEffect(() => { const loop = Animated.loop(Animated.sequence([Animated.timing(opacity, { toValue: .7, duration: 700, useNativeDriver: true }), Animated.timing(opacity, { toValue: .25, duration: 700, useNativeDriver: true })])); loop.start(); return () => loop.stop(); }, [opacity]);
 return <Animated.View accessibilityLabel="Loading local content" style={{ gap: spacing.md, padding: spacing.lg, opacity }}><View style={[styles.skeletonTitle, { backgroundColor: theme.text }]}/><View style={[styles.skeletonCard, { backgroundColor: theme.text }]}/><View style={styles.row}><View style={[styles.skeletonCard, { backgroundColor: theme.text, flex: 1 }]}/><View style={[styles.skeletonCard, { backgroundColor: theme.text, flex: 1 }]}/></View></Animated.View>;
}
interface TypingProps { label: string }
export function TypingIndicator({ label }: TypingProps) {
 const { theme } = useAccount(); const opacity = useRef(new Animated.Value(.4)).current;
 useEffect(() => { const loop = Animated.loop(Animated.sequence([Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }), Animated.timing(opacity, { toValue: .4, duration: 500, useNativeDriver: true })])); loop.start(); return () => loop.stop(); }, [opacity]);
 return <Animated.View accessibilityLiveRegion="polite" style={[styles.typing, { opacity }]}><Feather name="more-horizontal" size={24} color={theme.accent}/><Text style={[styles.small, { color: theme.text }]}>{label}</Text></Animated.View>;
}
const styles = StyleSheet.create({ empty: { alignItems: 'center', paddingVertical: spacing.lg, gap: spacing.md }, title: { fontSize: 20, fontWeight: '600', textAlign: 'center' }, body: { fontSize: 16, lineHeight: 26 }, small: { fontSize: 13, lineHeight: 21 }, success: { padding: spacing.md, borderWidth: 1, borderRadius: radii.md, flexDirection: 'row', alignItems: 'center', gap: spacing.md }, skeletonTitle: { width: '60%', height: 24, borderRadius: radii.sm }, skeletonCard: { height: 170, borderRadius: radii.md }, row: { flexDirection: 'row', gap: spacing.md }, typing: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center', padding: spacing.sm } });
