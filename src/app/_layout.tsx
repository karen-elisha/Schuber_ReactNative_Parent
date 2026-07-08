import { useEffect } from 'react';
import { LogBox } from 'react-native';
import { Slot } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { AppProvider } from '../context/AppContext';

// Prevent native splash screen from auto-hiding before asset loading is complete
SplashScreen.preventAutoHideAsync().catch(() => {});

// Ignore the Expo Go SDK 53 remote push warning so it doesn't block the screen
LogBox.ignoreLogs([
  'expo-notifications: Android Push notifications',
]);

export default function RootLayout() {
  useEffect(() => {
    // Hide the native splash screen once the JS layout has mounted
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <SafeAreaProvider>
      <AppProvider>
        <Slot />
      </AppProvider>
    </SafeAreaProvider>
  );
}
