import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet } from 'react-native';
import { Redirect, useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { ChatView } from '@/components/feature/Chat';
import { Matching } from '@/components/feature/Matching';
import { Discover, PersonProfile } from '@/components/feature/Discover';
import { Suggestions, Jobs, Masterclass, Partnership } from '@/components/feature/Resources';
import { Fundability, Insights } from '@/components/feature/Analytics';
import { Saved } from '@/components/feature/Saved';
import { Work, VisitorSuggestions } from '@/components/feature/Publishing';
import { EditProfile, Cv, Portfolio, SocialLinks, StartupDetail } from '@/components/feature/ProfileDetails';
import { DemoNotice } from '@/components/feature/Panels';
import { useAccount } from '@/hooks/useAccount';
import { useDimensions } from '@/hooks/useDimensions';
const titles: Record<string, string> = { coach: 'AI Coach', matching: 'AI Matching', discover: 'Discover', suggestions: 'Suggestions', masterclass: 'Masterclass', jobs: 'Jobs', partnership: 'Partnership', fundability: 'Findability', saved: 'Saved', insights: 'Insights', work: 'Work', submit: 'Suggestions', edit: 'Edit Profile', cv: 'CV', portfolio: 'Portfolio', social: 'Social links', chat: 'Message', person: 'Profile', startup: 'Startup' };
export default function DetailPage() {
 const { section = 'discover', x, y, w, h } = useLocalSearchParams<{ section: string; x?: string; y?: string; w?: string; h?: string }>();
 const { data, ready, theme } = useAccount(); const { width, height } = useDimensions(); const animation = useRef(new Animated.Value(w ? 0 : 1)).current;
 useEffect(() => { Animated.timing(animation, { toValue: 1, duration: 280, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(); }, [animation]);
 if (ready && !data.registered) return <Redirect href="/"/>;
 if (data.frozen) return <Redirect href="/(tabs)"/>;
 let content;
 switch (section) {
  case 'coach': content = <ChatView coach/>; break;
  case 'chat': content = <ChatView/>; break;
  case 'matching': content = <Matching/>; break;
  case 'discover': content = <Discover/>; break;
  case 'person': content = <PersonProfile/>; break;
  case 'suggestions': content = <Suggestions/>; break;
  case 'masterclass': content = <Masterclass/>; break;
  case 'jobs': content = <Jobs/>; break;
  case 'partnership': content = <Partnership/>; break;
  case 'fundability': content = <Fundability/>; break;
  case 'saved': content = <Saved/>; break;
  case 'insights': content = <Insights/>; break;
  case 'work': content = <Work/>; break;
  case 'submit': content = <VisitorSuggestions/>; break;
  case 'edit': content = <EditProfile/>; break;
  case 'cv': content = <Cv/>; break;
  case 'portfolio': content = <Portfolio/>; break;
  case 'social': content = <SocialLinks/>; break;
  case 'startup': content = <StartupDetail/>; break;
  default: content = <DemoNotice>This section is not available. Return to your dashboard.</DemoNotice>;
 }
 const originScale = Math.max(.15, Math.min(1, Number(w || width) / width));
 return <Animated.View style={[styles.root, { backgroundColor: theme.background, opacity: animation.interpolate({ inputRange: [0, 1], outputRange: [.35, 1] }), transform: [{ translateX: animation.interpolate({ inputRange: [0, 1], outputRange: [Number(x || 0) + Number(w || width) / 2 - width / 2, 0] }) }, { translateY: animation.interpolate({ inputRange: [0, 1], outputRange: [Number(y || 0) + Number(h || height) / 2 - height / 2, 0] }) }, { scale: animation.interpolate({ inputRange: [0, 1], outputRange: [originScale, 1] }) }] }]}><Screen title={titles[section] || section} back>{content}</Screen></Animated.View>;
}
const styles = StyleSheet.create({ root: { flex: 1 } });
