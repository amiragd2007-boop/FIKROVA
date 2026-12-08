import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router';
import { useAccount } from '@/hooks/useAccount';
import { TabBar } from '@/components/layout/TabBar';
import { Screen } from '@/components/layout/Screen';
import { Button, Label } from '@/components/ui/Controls';
export default function TabLayout() {
 const { data, ready, update, theme } = useAccount();
 if (!ready) return null;
 if (!data.registered) return <Redirect href="/"/>;
 if (data.frozen) return <Screen title="Account frozen" subtitle="Your data is safely preserved on this device."><Label subtle>Your account is paused locally. Unfreeze to return to your community, or manage your account in Settings.</Label><Button title="Unfreeze account" onPress={() => update({ frozen: false })}/></Screen>;
 return <Tabs tabBar={props => <TabBar {...props}/>} screenOptions={{ headerShown: false, animation: 'fade', sceneStyle: { backgroundColor: theme.background } }}><Tabs.Screen name="index" options={{ title: 'Home' }}/><Tabs.Screen name="profile" options={{ title: 'Profile' }}/><Tabs.Screen name="message" options={{ title: 'Message' }}/><Tabs.Screen name="startups" options={{ title: 'Startups', href: data.role === 'Visitor' ? null : '/(tabs)/startups' }}/><Tabs.Screen name="notification" options={{ title: 'Notification' }}/></Tabs>;
}
