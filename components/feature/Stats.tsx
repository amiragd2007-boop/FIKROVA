import { memo, useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useAccount } from '@/hooks/useAccount';
import { alpha, brand } from '@/constants/theme';
interface CountProps { value: number; suffix?: string; size?: number }
export const CountUp = memo(function CountUp({ value, suffix = '', size = 30 }: CountProps) {
 const { theme } = useAccount(); const [count, setCount] = useState(0);
 useEffect(() => { const start = Date.now(); const timer = setInterval(() => { const progress = Math.min(1, (Date.now() - start) / 900); setCount(Math.round(value * (1 - Math.pow(1 - progress, 3)))); if (progress === 1) clearInterval(timer); }, 30); return () => clearInterval(timer); }, [value]);
 return <Text style={{ color: theme.accent, fontSize: size, fontWeight: '700', letterSpacing: -1 }}>{count.toLocaleString()}{suffix}</Text>;
});
interface RingProps { score: number; size?: number; label?: string }
export function ProgressRing({ score, size = 190, label = 'FUNDING READINESS' }: RingProps) {
 const { theme } = useAccount(); const [progress, setProgress] = useState(0); const circumference = 2 * Math.PI * 75;
 useEffect(() => { const start = Date.now(); const timer = setInterval(() => { const p = Math.min(1, (Date.now() - start) / 1000); setProgress(score * (1 - Math.pow(1 - p, 3))); if (p === 1) clearInterval(timer); }, 30); return () => clearInterval(timer); }, [score]);
 return <View style={{ width: size, height: size, alignSelf: 'center', justifyContent: 'center', alignItems: 'center' }}><Svg width={size} height={size} viewBox="0 0 180 180" style={StyleSheet.absoluteFill}><Circle cx="90" cy="90" r="75" stroke={theme.border} strokeWidth="9" fill="none"/><Circle cx="90" cy="90" r="75" stroke={brand.gold} strokeWidth="9" fill="none" strokeDasharray={`${circumference}`} strokeDashoffset={circumference * (1 - progress / 100)} strokeLinecap="round" rotation="-90" origin="90,90"/></Svg><CountUp value={score} size={48}/><Text style={[styles.ringLabel, { color: theme.subtle }]}>/ 100</Text><Text style={[styles.ringLabel, { color: theme.subtle, fontSize: 10, marginTop: 8 }]}>{label}</Text></View>;
}
interface ChartProps { values: number[]; labels?: string[] }
export function BarChart({ values, labels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] }: ChartProps) {
 const { theme } = useAccount(); const motion = useRef(new Animated.Value(0)).current;
 useEffect(() => { Animated.timing(motion, { toValue: 1, duration: 280, useNativeDriver: false }).start(); }, [motion, values]);
 return <View style={styles.chart}>{values.map((value, index) => <View key={index} style={styles.barWrap}><Animated.View style={[styles.bar, { height: motion.interpolate({ inputRange: [0, 1], outputRange: [0, Math.max(0, value / Math.max(1, ...values) * 128)] }), backgroundColor: index === values.length - 1 ? theme.accent : alpha(theme.accent, .42) }]}/><Text style={[styles.day, { color: theme.subtle }]}>{labels[index] || String(index + 1)}</Text></View>)}</View>;
}
const styles = StyleSheet.create({ ringLabel: { fontSize: 14, letterSpacing: 1 }, chart: { height: 180, flexDirection: 'row', alignItems: 'flex-end', gap: 12, marginTop: 24 }, barWrap: { flex: 1, alignItems: 'center', gap: 12 }, bar: { width: '100%', borderTopLeftRadius: 8, borderTopRightRadius: 8 }, day: { fontSize: 12 } });
