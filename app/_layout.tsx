import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AlertProvider } from '@/template';
import { AccountProvider } from '@/contexts/AccountContext';
import { StyleSheet, View } from 'react-native';
import { useAccount } from '@/hooks/useAccount';
import { Skeleton } from '@/components/ui/Feedback';
function AppNavigator() {
 const { ready, theme } = useAccount();
 if (!ready) return <View style={[styles.root, { backgroundColor: theme.background }]}><Skeleton/></View>;
 return <View style={[styles.root, { backgroundColor: theme.background }]}><StatusBar hidden/><Stack screenOptions={{ headerShown: false, animation: 'fade', animationDuration: 280, contentStyle: { backgroundColor: theme.background } }}><Stack.Screen name="index"/><Stack.Screen name="roles"/><Stack.Screen name="register"/><Stack.Screen name="setup"/><Stack.Screen name="interests"/><Stack.Screen name="(tabs)"/><Stack.Screen name="settings" options={{ animation: 'slide_from_right' }}/><Stack.Screen name="detail/[section]"/><Stack.Screen name="startup-editor" options={{ animation: 'slide_from_right' }}/><Stack.Screen name="artwork/[id]" options={{ animation: 'fade' }}/></Stack></View>;
}
export default function RootLayout() {
 return <AlertProvider><SafeAreaProvider><AccountProvider><AppNavigator/></AccountProvider></SafeAreaProvider></AlertProvider>;
}
const styles = StyleSheet.create({ root: { flex: 1 } });
