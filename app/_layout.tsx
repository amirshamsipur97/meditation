import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAuthStore } from '../src/store/authStore';
import { useContentStore } from '../src/store/contentStore';

export default function RootLayout() {
  const loadAuth = useAuthStore((s) => s.loadPersistedState);
  const loadContent = useContentStore((s) => s.loadPersistedState);

  useEffect(() => {
    Promise.all([loadAuth(), loadContent()]);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(onboarding)" />
          <Stack.Screen name="(main)" />
          <Stack.Screen name="player/[id]" options={{ presentation: 'modal' }} />
          <Stack.Screen name="course/[id]" />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
