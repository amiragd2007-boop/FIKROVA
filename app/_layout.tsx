import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AlertProvider } from '@/template';
import { AccountProvider } from '@/contexts/AccountContext';
import { brand } from '@/constants/theme';
export default function RootLayout() {
 return <AlertProvider><SafeAreaProvider><AccountProvider><StatusBar hidden/><Stack screenOptions={{ headerShown: false, animation: 'fade', animationDuration: 280, contentStyle: { backgroundColor: brand.indigo } }}><Stack.Screen name="index"/><Stack.Screen name="roles"/><Stack.Screen name="register"/><Stack.Screen name="setup"/><Stack.Screen name="interests"/><Stack.Screen name="(tabs)"/><Stack.Screen name="settings" options={{ animation: 'slide_from_right' }}/><Stack.Screen name="detail/[section]"/><Stack.Screen name="artwork/[id]" options={{ animation: 'fade' }}/></Stack></AccountProvider></SafeAreaProvider></AlertProvider>;
}
