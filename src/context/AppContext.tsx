import React, { createContext, useState, useEffect, useContext } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

export type TripStatus = 'waiting' | 'boarded' | 'in_transit' | 'arriving' | 'arrived';
export type ThemeMode = 'system' | 'light' | 'dark';

export interface AlertItem {
  id: string;
  time: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'danger';
}

// Foreground local notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export const ThemeColors = {
  light: {
    background: '#FFFFFF',
    card: '#FFFFFF',
    text: '#1A1A1A',
    textSecondary: '#60646C',
    border: '#EAEAEA',
    backgroundElement: '#F2F2F7',
    inputBg: '#FAFAFA',
    inputBorder: '#E5E5EA',
    primary: '#FFC72C',
    success: '#34C759',
    danger: '#FF3B30',
    warning: '#FF9500',
    info: '#5E35B1',
    cardHeaderBg: '#FAFAFA',
    badgeBg: '#F2F2F7',
    tabActive: '#000000',
    tabInactive: '#8E8E93',
  },
  dark: {
    background: '#000000',
    card: '#1C1C1E',
    text: '#FFFFFF',
    textSecondary: '#AEAEB2',
    border: '#2C2C2E',
    backgroundElement: '#2C2C2E',
    inputBg: '#121212',
    inputBorder: '#2C2C2E',
    primary: '#FFC72C',
    success: '#30D158',
    danger: '#FF453A',
    warning: '#FF9F0A',
    info: '#BF5AF2',
    cardHeaderBg: '#2C2C2E',
    badgeBg: '#2C2C2E',
    tabActive: '#FFC72C',
    tabInactive: '#AEAEB2',
  }
};

export type ThemeColorsType = typeof ThemeColors.light;

export interface AppContextType {
  isLoggedIn: boolean;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  memberSince: string;
  subscriptionActive: boolean;
  subscriptionPlan: string;
  childName: string;
  childClass: string;
  childSchool: string;
  pickupLocation: string;
  dropLocation: string;
  vehicleNumber: string;
  driverName: string;
  driverPhone: string;
  driverRating: string;
  driverTrustScore: string;
  driverExperience: string;
  tripStatus: TripStatus;
  colors: ThemeColorsType;
  themeMode: ThemeMode;
  currentTheme: 'light' | 'dark';
  setThemeMode: (mode: ThemeMode) => Promise<void>;
  etaMinutes: number;
  routeProgress: number; // 0 to 100
  sosTriggered: boolean;
  alerts: AlertItem[];
  isLoading: boolean;
  login: (email: string, name?: string) => Promise<void>;
  signup: (name: string, email: string, phone: string, childName: string, childClass: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (name: string, email: string, phone: string, childName: string, childClass: string) => Promise<void>;
  triggerSOS: (status: boolean) => void;
  activateSubscription: () => void;
  resetTripSimulation: () => void;
  addAlert: (title: string, message: string, type: AlertItem['type']) => void;
  setTripStatus: (status: TripStatus) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [parentName, setParentName] = useState('Sarah Jenkins');
  const [parentEmail, setParentEmail] = useState('sarah.j@schuber.com');
  const [parentPhone, setParentPhone] = useState('+91 98765 43210');
  const [memberSince, setMemberSince] = useState('July 2026');
  const [subscriptionActive, setSubscriptionActive] = useState(true);
  const [subscriptionPlan, setSubscriptionPlan] = useState('Premium Tracker - Van #14');

  // Theme support state
  const [themeMode, setThemeModeState] = useState<ThemeMode>('system');
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('light');

  // Student Info
  const [childName, setChildName] = useState('Liam Jenkins');
  const [childClass, setChildClass] = useState('Class 4-B');
  const [childSchool, setChildSchool] = useState('Oakridge International School');
  const [pickupLocation, setPickupLocation] = useState('Green Glen Layout, Sector 3');
  const [dropLocation, setDropLocation] = useState('Oakridge Campus, Gate 2');

  // Driver & Vehicle Details
  const [vehicleNumber, setVehicleNumber] = useState('KA-51-EX-8839');
  const [driverName, setDriverName] = useState('Rajesh Kumar');
  const [driverPhone, setDriverPhone] = useState('+91 98450 12345');
  const [driverRating, setDriverRating] = useState('4.9');
  const [driverTrustScore, setDriverTrustScore] = useState('9.8/10');
  const [driverExperience, setDriverExperience] = useState('9+ Years');

  // Trip Live Status
  const [tripStatus, setTripStatusState] = useState<TripStatus>('in_transit');
  const [etaMinutes, setEtaMinutes] = useState(12);
  const [routeProgress, setRouteProgress] = useState(35);
  const [sosTriggered, setSosTriggered] = useState(false);

  // Alerts
  const [alerts, setAlerts] = useState<AlertItem[]>([
    {
      id: '1',
      time: '08:15 AM',
      title: 'Liam Boarded',
      message: 'Liam has successfully boarded Rajesh Kumar\'s van.',
      type: 'success',
    },
    {
      id: '2',
      time: '08:20 AM',
      title: 'Route Started',
      message: 'The vehicle is on route to Oakridge International School.',
      type: 'info',
    },
  ]);

  // Compute active theme dynamically when themeMode or systemScheme changes
  useEffect(() => {
    if (themeMode === 'system') {
      setCurrentTheme(systemScheme === 'dark' ? 'dark' : 'light');
    } else {
      setCurrentTheme(themeMode);
    }
  }, [themeMode, systemScheme]);

  // Request notifications permissions inside user session startup
  useEffect(() => {
    async function requestPermissions() {
      try {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;
        if (existingStatus !== 'granted') {
          const { status } = await Notifications.requestPermissionsAsync();
          finalStatus = status;
        }
        if (finalStatus !== 'granted') {
          console.warn('Failed to get permissions for local push notifications!');
        }
      } catch (e) {
        console.error('Error requesting notification permissions', e);
      }
    }
    requestPermissions();
  }, []);

  // Load Session and Theme configuration
  useEffect(() => {
    async function loadSession() {
      try {
        const storedLogin = await AsyncStorage.getItem('@schuber_is_logged_in');
        const storedTheme = await AsyncStorage.getItem('@schuber_theme_mode');
        
        if (storedTheme) {
          setThemeModeState(storedTheme as ThemeMode);
        }
        
        if (storedLogin === 'true') {
          const storedParentName = await AsyncStorage.getItem('@schuber_parent_name');
          const storedParentEmail = await AsyncStorage.getItem('@schuber_parent_email');
          const storedParentPhone = await AsyncStorage.getItem('@schuber_parent_phone');
          const storedChildName = await AsyncStorage.getItem('@schuber_child_name');
          const storedChildClass = await AsyncStorage.getItem('@schuber_child_class');
          
          if (storedParentName) setParentName(storedParentName);
          if (storedParentEmail) setParentEmail(storedParentEmail);
          if (storedParentPhone) setParentPhone(storedParentPhone);
          if (storedChildName) setChildName(storedChildName);
          if (storedChildClass) setChildClass(storedChildClass);
          
          setIsLoggedIn(true);
        }
      } catch (e) {
        console.error('Failed to load session', e);
      } finally {
        setIsLoading(false);
      }
    }
    loadSession();
  }, []);

  // Theme modifier
  const setThemeMode = async (mode: ThemeMode) => {
    try {
      setThemeModeState(mode);
      await AsyncStorage.setItem('@schuber_theme_mode', mode);
    } catch (e) {
      console.error('Failed to save theme choice', e);
    }
  };

  // Helper to trigger system push notifications on phone
  const triggerLocalPushNotification = async (title: string, body: string) => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          sound: true,
          badge: 0,
        },
        trigger: null, // immediate push banner
      });
    } catch (e) {
      console.error('Failed to trigger local notification', e);
    }
  };

  // Live Trip Progress Simulation Loop
  useEffect(() => {
    if (!isLoggedIn || tripStatus === 'waiting' || tripStatus === 'arrived' || sosTriggered) {
      return;
    }

    const interval = setInterval(() => {
      setRouteProgress((prev) => {
        const next = prev + 2;
        if (next >= 100) {
          clearInterval(interval);
          setTripStatusState('arrived');
          setEtaMinutes(0);
          addAlert('Arrived at School', `${childName} has arrived safely at ${childSchool}.`, 'success');
          return 100;
        }

        if (next >= 85 && tripStatus !== 'arriving') {
          setTripStatusState('arriving');
          addAlert('Arriving Soon', `The van is less than 2 minutes away from ${childSchool}.`, 'warning');
        }

        const remaining = Math.max(1, Math.round(15 * (1 - next / 100)));
        setEtaMinutes(remaining);

        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isLoggedIn, tripStatus, sosTriggered, childName, childSchool]);

  const addAlert = (title: string, message: string, type: AlertItem['type']) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newAlert: AlertItem = {
      id: Date.now().toString(),
      time: timeString,
      title,
      message,
      type,
    };
    setAlerts((prev) => [newAlert, ...prev]);

    triggerLocalPushNotification(title, message);
  };

  const login = async (email: string, name?: string) => {
    try {
      const parentNameVal = name || (email.split('@')[0] || 'Parent').replace('.', ' ');
      const cleanName = parentNameVal.charAt(0).toUpperCase() + parentNameVal.slice(1);
      
      setParentName(cleanName);
      setParentEmail(email);
      setIsLoggedIn(true);
      
      await AsyncStorage.setItem('@schuber_is_logged_in', 'true');
      await AsyncStorage.setItem('@schuber_parent_name', cleanName);
      await AsyncStorage.setItem('@schuber_parent_email', email);
    } catch (e) {
      console.error('Failed to save login session', e);
    }
  };

  const signup = async (name: string, email: string, phone: string, cName: string, cClass: string) => {
    try {
      setParentName(name);
      setParentEmail(email);
      setParentPhone(phone);
      setChildName(cName);
      setChildClass(cClass);
      setIsLoggedIn(true);

      await AsyncStorage.setItem('@schuber_is_logged_in', 'true');
      await AsyncStorage.setItem('@schuber_parent_name', name);
      await AsyncStorage.setItem('@schuber_parent_email', email);
      await AsyncStorage.setItem('@schuber_parent_phone', phone);
      await AsyncStorage.setItem('@schuber_child_name', cName);
      await AsyncStorage.setItem('@schuber_child_class', cClass);
      
      addAlert('Account Created', 'Welcome to Schuber parent portal. Safety first, always.', 'info');
    } catch (e) {
      console.error('Failed to save signup session', e);
    }
  };

  const logout = async () => {
    try {
      setIsLoggedIn(false);
      setSosTriggered(false);
      await AsyncStorage.removeItem('@schuber_is_logged_in');
    } catch (e) {
      console.error('Failed to clear login session', e);
    }
  };

  const updateProfile = async (name: string, email: string, phone: string, cName: string, cClass: string) => {
    try {
      setParentName(name);
      setParentEmail(email);
      setParentPhone(phone);
      setChildName(cName);
      setChildClass(cClass);

      await AsyncStorage.setItem('@schuber_parent_name', name);
      await AsyncStorage.setItem('@schuber_parent_email', email);
      await AsyncStorage.setItem('@schuber_parent_phone', phone);
      await AsyncStorage.setItem('@schuber_child_name', cName);
      await AsyncStorage.setItem('@schuber_child_class', cClass);
      
      addAlert('Profile Updated', 'Your profile details have been updated.', 'info');
    } catch (e) {
      console.error('Failed to update profile details', e);
    }
  };

  const triggerSOS = (status: boolean) => {
    setSosTriggered(status);
    if (status) {
      addAlert('SOS ALERT TRIGGERED', 'Emergency SOS signal broadcasted to Rajesh Kumar & backup drivers.', 'danger');
    } else {
      addAlert('SOS Alert Cleared', 'The emergency signal has been marked resolved.', 'info');
    }
  };

  const activateSubscription = () => {
    setSubscriptionActive(true);
    addAlert('Subscription Active', 'UPI Cashless Subscription renewed successfully.', 'success');
  };

  const resetTripSimulation = () => {
    setRouteProgress(0);
    setEtaMinutes(15);
    setTripStatusState('boarded');
    setSosTriggered(false);
    addAlert('Trip Simulated Restart', 'Restarting trip simulation: Liam has boarded the van.', 'success');
  };

  const setTripStatus = (status: TripStatus) => {
    setTripStatusState(status);
    if (status === 'waiting') {
      setRouteProgress(0);
      setEtaMinutes(0);
    } else if (status === 'boarded') {
      setRouteProgress(5);
      setEtaMinutes(15);
    } else if (status === 'in_transit') {
      setRouteProgress(35);
      setEtaMinutes(12);
    } else if (status === 'arrived') {
      setRouteProgress(100);
      setEtaMinutes(0);
    }
  };

  const colors = ThemeColors[currentTheme];

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        parentName,
        parentEmail,
        parentPhone,
        memberSince,
        subscriptionActive,
        subscriptionPlan,
        childName,
        childClass,
        childSchool,
        pickupLocation,
        dropLocation,
        vehicleNumber,
        driverName,
        driverPhone,
        driverRating,
        driverTrustScore,
        driverExperience,
        tripStatus,
        colors,
        themeMode,
        currentTheme,
        setThemeMode,
        etaMinutes,
        routeProgress,
        sosTriggered,
        alerts,
        isLoading,
        login,
        signup,
        logout,
        updateProfile,
        triggerSOS,
        activateSubscription,
        resetTripSimulation,
        addAlert,
        setTripStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
