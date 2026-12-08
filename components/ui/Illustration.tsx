import { memo, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { illustrationUri, welcomeUri } from '@/services/illustrations';
interface IllustrationProps { kind: string; size?: number; welcome?: boolean }
export const Illustration = memo(function Illustration({ kind, size = 140, welcome = false }: IllustrationProps) {
 const motion = useRef(new Animated.Value(0)).current;
 const [reduced, setReduced] = useState(false);
 useEffect(() => { AccessibilityInfo.isReduceMotionEnabled().then(setReduced); const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced); return () => sub.remove(); }, []);
 useEffect(() => { if (reduced) return; const loop = Animated.loop(Animated.sequence([Animated.timing(motion, { toValue: 1, duration: 2800, useNativeDriver: true }), Animated.timing(motion, { toValue: 0, duration: 2800, useNativeDriver: true })])); loop.start(); return () => loop.stop(); }, [motion, reduced]);
 return <View style={{ width: size, height: welcome ? size * 1.14 : size }}><Animated.View style={[styles.full, { transform: [{ translateY: motion.interpolate({ inputRange: [0, 1], outputRange: [3, -5] }) }, { rotate: motion.interpolate({ inputRange: [0, 1], outputRange: ['-1.5deg', '1.5deg'] }) }] }]}><Image source={{ uri: welcome ? welcomeUri() : illustrationUri(kind) }} style={styles.full} contentFit="contain" transition={200} accessibilityLabel={welcome ? 'Collaborators climbing stacked books toward a glowing idea lightbulb' : `${kind} dimensional illustration`} /></Animated.View></View>;
});
const styles = StyleSheet.create({ full: { width: '100%', height: '100%' } });
