import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet, Text, StatusBar, BackHandler } from 'react-native';
import { useApp } from '../context/AppContext';
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SubscriptionScreen from '../screens/SubscriptionScreen';
import SchuberLogo from '../components/SchuberLogo';

type AuthScreens = 'welcome' | 'login' | 'signup';
type AppScreens = 'home' | 'profile' | 'subscriptions';

export default function Index() {
  const { isLoggedIn, isLoading, colors, currentTheme } = useApp();
  
  // Navigation sub-state
  const [authScreen, setAuthScreen] = useState<AuthScreens>('welcome');
  const [appScreen, setAppScreen] = useState<AppScreens>('home');

  // Handle auto redirection when login state changes
  useEffect(() => {
    if (isLoggedIn) {
      setAppScreen('home');
    } else {
      setAuthScreen('welcome');
    }
  }, [isLoggedIn]);

  // Hook into Android Hardware Back Press
  useEffect(() => {
    const handleBackPress = () => {
      if (!isLoggedIn) {
        if (authScreen === 'login' || authScreen === 'signup') {
          setAuthScreen('welcome');
          return true; // Intercepted, do not exit
        }
        return false; // Exit app
      } else {
        if (appScreen === 'profile' || appScreen === 'subscriptions') {
          setAppScreen('home');
          return true; // Intercepted, go back to tracking dashboard
        }
        return false; // Let OS handle it (minimizes/exits app)
      }
    };

    const subscription = BackHandler.addEventListener('hardwareBackPress', handleBackPress);
    return () => {
      subscription.remove();
    };
  }, [isLoggedIn, authScreen, appScreen]);

  // Render Splash Loader while loading AsyncStorage session
  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <StatusBar barStyle={currentTheme === 'dark' ? 'light-content' : 'dark-content'} />
        <SchuberLogo size="large" showTagline={false} />
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 24 }} />
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Securing Connection...</Text>
      </View>
    );
  }

  // Active User Flow (Logged In)
  if (isLoggedIn) {
    return (
      <View style={[styles.appContainer, { backgroundColor: colors.background }]}>
        <StatusBar barStyle={currentTheme === 'dark' ? 'light-content' : 'dark-content'} />
        {appScreen === 'home' && (
          <HomeScreen onNavigate={(screen) => setAppScreen(screen)} />
        )}
        {appScreen === 'profile' && (
          <ProfileScreen onNavigate={(screen) => setAppScreen(screen)} />
        )}
        {appScreen === 'subscriptions' && (
          <SubscriptionScreen onNavigate={(screen) => setAppScreen(screen)} />
        )}
      </View>
    );
  }

  // Guest Onboarding Flow (Logged Out)
  return (
    <View style={[styles.appContainer, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={currentTheme === 'dark' ? 'light-content' : 'dark-content'} />
      {authScreen === 'welcome' && (
        <WelcomeScreen onNavigate={(screen) => setAuthScreen(screen)} />
      )}
      {authScreen === 'login' && (
        <LoginScreen onNavigate={(screen) => {
          if (screen === 'home') {
            setAppScreen('home');
          } else {
            setAuthScreen(screen);
          }
        }} />
      )}
      {authScreen === 'signup' && (
        <SignupScreen onNavigate={(screen) => {
          if (screen === 'home') {
            setAppScreen('home');
          } else {
            setAuthScreen(screen);
          }
        }} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 12,
  },
  appContainer: {
    flex: 1,
  },
});
