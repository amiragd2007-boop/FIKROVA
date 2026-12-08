import { useMemo, useRef, useState } from 'react';
import { Animated, PanResponder } from 'react-native';
import { useAccount } from './useAccount';
import { investorRecommendations } from '@/services/evaluation';
export function useMatching() {
 const { data, toggle } = useAccount();
 const investors = useMemo(() => investorRecommendations(data.industry, data.stage, data.funding), [data.industry, data.stage, data.funding]);
 const [index, setIndex] = useState(0); const [feedback, setFeedback] = useState('');
 const position = useRef(new Animated.ValueXY()).current; const locking = useRef(false);
 const current = investors[index % investors.length];
 const swipe = (direction: number) => {
  if (locking.current) return; locking.current = true;
  Animated.timing(position, { toValue: { x: direction * 500, y: 10 }, duration: 240, useNativeDriver: true }).start(() => {
   if (direction > 0) { if (!data.connections.includes(current.id)) toggle('connections', current.id); setFeedback(`Connection requested with ${current.name} · Demo`); } else setFeedback(`${current.name} skipped. Discover your next match.`);
   setIndex(old => old + 1); position.setValue({ x: 0, y: 0 }); locking.current = false;
  });
 };
 const responder = PanResponder.create({ onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 12 && Math.abs(gesture.dx) > Math.abs(gesture.dy), onPanResponderMove: (_, gesture) => position.setValue({ x: gesture.dx, y: gesture.dy * .1 }), onPanResponderRelease: (_, gesture) => { if (Math.abs(gesture.dx) > 70) swipe(gesture.dx > 0 ? 1 : -1); else Animated.spring(position, { toValue: { x: 0, y: 0 }, useNativeDriver: true }).start(); } });
 return { current, index, investors, position, responder, swipe, feedback };
}
