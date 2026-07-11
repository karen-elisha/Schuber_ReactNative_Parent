import React, { createContext, useContext, useEffect, useState } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

// Firebase imports
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc
} from 'firebase/firestore';
import { auth, db } from '../config/firebase';

export type TripStatus = 'waiting' | 'boarded' | 'in_transit' | 'arriving' | 'arrived';
export type ThemeMode = 'light' | 'dark';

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
    background: '#FFF7E1',
    card: '#FFFFFF',
    text: '#1F1B24',
    textSecondary: '#6B6B6B',
    border: '#EFEAE0',
    backgroundElement: '#F6F6F6',
    inputBg: '#F6F6F6',
    inputBorder: '#EFEAE0',
    primary: '#FFC72C',
    success: '#2FAE60',
    danger: '#E14434',
    warning: '#F4941A',
    info: '#FDBB63',
    cardHeaderBg: '#F6F6F6',
    badgeBg: '#FBE0C6',
    tabActive: '#E07C00',
    tabInactive: '#9B9B9B',
    successBg: '#E4F6EB',
    dangerBg: '#FCE8E5',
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
    successBg: '#142E1B',
    dangerBg: '#3C1F1F',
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
  childAge: string;
  numberOfChildren: string;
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
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, phone: string, childName: string, childClass: string, childAge: string, numberOfChildren: string, childSchool: string, pickupLocation: string, dropLocation: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (name: string, email: string, phone: string, childName: string, childClass: string, childAge: string, numberOfChildren: string, childSchool: string, pickupLocation: string, dropLocation: string) => Promise<void>;
  triggerSOS: (status: boolean) => void;
  activateSubscription: () => void;
  resetTripSimulation: () => void;
  addAlert: (title: string, message: string, type: AlertItem['type']) => void;
  setTripStatus: (status: TripStatus) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const getDefaultAlerts = (childName: string = 'Liam Jenkins'): AlertItem[] => {
  const childFirstName = childName.split(' ')[0] || childName;
  return [
    {
      id: '1',
      time: '08:15 AM',
      title: `${childFirstName} Boarded`,
      message: `${childFirstName} has successfully boarded Rajesh Kumar's van.`,
      type: 'success',
    },
    {
      id: '2',
      time: '08:20 AM',
      title: 'Route Started',
      message: 'The vehicle is on route to Oakridge International School.',
      type: 'info',
    },
  ];
};

export function AppProvider({ children }: { children: React.ReactNode }) {

  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [parentName, setParentName] = useState('Sarah Jenkins');
  const [parentEmail, setParentEmail] = useState('sarah.j@schuber.com');
  const [parentPhone, setParentPhone] = useState('+91 98765 43210');
  const [memberSince, setMemberSince] = useState('July 2026');
  const [subscriptionActive, setSubscriptionActive] = useState(true);
  const [subscriptionPlan, setSubscriptionPlan] = useState('Premium Tracker - Van #14');

  // Theme support state
  const [themeMode, setThemeModeState] = useState<ThemeMode>('light');
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('light');

  // Student Info
  const [childName, setChildName] = useState('Liam Jenkins');
  const [childClass, setChildClass] = useState('Class 4-B');
  const [childAge, setChildAge] = useState('9');
  const [numberOfChildren, setNumberOfChildren] = useState('1');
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
  const [alerts, setAlerts] = useState<AlertItem[]>(getDefaultAlerts());

  // Compute active theme dynamically when themeMode changes
  useEffect(() => {
    setCurrentTheme(themeMode);
  }, [themeMode]);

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

  const resetStateToDefaults = (newChildName?: string) => {
    const cName = newChildName || 'Liam Jenkins';
    setParentName('Sarah Jenkins');
    setParentEmail('sarah.j@schuber.com');
    setParentPhone('+91 98765 43210');
    setChildName(cName);
    setChildClass('Class 4-B');
    setChildAge('9');
    setNumberOfChildren('1');
    setChildSchool('Oakridge International School');
    setPickupLocation('Green Glen Layout, Sector 3');
    setDropLocation('Oakridge Campus, Gate 2');
    setVehicleNumber('KA-51-EX-8839');
    setDriverName('Rajesh Kumar');
    setDriverPhone('+91 98450 12345');
    setDriverRating('4.9');
    setDriverTrustScore('9.8/10');
    setDriverExperience('9+ Years');
    setTripStatusState('in_transit');
    setEtaMinutes(12);
    setRouteProgress(35);
    setSosTriggered(false);
    setAlerts(getDefaultAlerts(cName));
  };

  // Listen to Firebase Auth state changes and load Theme config
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          // User is signed in, fetch details from Firestore
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          let userData: any = null;
          let docFetched = false;

          try {
            const userDocSnap = await getDoc(userDocRef);
            if (userDocSnap.exists()) {
              userData = userDocSnap.data();
              docFetched = true;
            }
          } catch (firestoreError) {
            console.warn('Firestore fetch failed (possibly offline), falling back to AsyncStorage details:', firestoreError);
          }

          if (docFetched && userData) {
            setParentName(userData.parentName || 'Parent');
            setParentEmail(userData.email || firebaseUser.email || '');
            setParentPhone(userData.phone || '');
            setChildName(userData.childName || 'Liam Jenkins');
            setChildClass(userData.childClass || 'Class 4-B');
            setChildAge(userData.childAge || '9');
            setNumberOfChildren(userData.numberOfChildren || '1');
            setChildSchool(userData.childSchool || 'Oakridge International School');
            setPickupLocation(userData.pickupLocation || 'Green Glen Layout, Sector 3');
            setDropLocation(userData.dropLocation || 'Oakridge Campus, Gate 2');

            // Also store details in AsyncStorage for quick initial offline access
            await AsyncStorage.setItem('@schuber_parent_name', userData.parentName || '');
            await AsyncStorage.setItem('@schuber_parent_email', userData.email || firebaseUser.email || '');
            await AsyncStorage.setItem('@schuber_parent_phone', userData.phone || '');
            await AsyncStorage.setItem('@schuber_child_name', userData.childName || '');
            await AsyncStorage.setItem('@schuber_child_class', userData.childClass || '');
            await AsyncStorage.setItem('@schuber_child_age', userData.childAge || '');
            await AsyncStorage.setItem('@schuber_number_of_children', userData.numberOfChildren || '');
            await AsyncStorage.setItem('@schuber_child_school', userData.childSchool || '');
            await AsyncStorage.setItem('@schuber_pickup_location', userData.pickupLocation || '');
            await AsyncStorage.setItem('@schuber_drop_location', userData.dropLocation || '');
          } else {
            // Document doesn't exist or fetch failed, try local storage fallback
            const storedParentName = await AsyncStorage.getItem('@schuber_parent_name');
            const storedParentEmail = await AsyncStorage.getItem('@schuber_parent_email');
            const storedParentPhone = await AsyncStorage.getItem('@schuber_parent_phone');
            const storedChildName = await AsyncStorage.getItem('@schuber_child_name');
            const storedChildClass = await AsyncStorage.getItem('@schuber_child_class');
            const storedChildAge = await AsyncStorage.getItem('@schuber_child_age');
            const storedNumberOfChildren = await AsyncStorage.getItem('@schuber_number_of_children');
            const storedChildSchool = await AsyncStorage.getItem('@schuber_child_school');
            const storedPickupLocation = await AsyncStorage.getItem('@schuber_pickup_location');
            const storedDropLocation = await AsyncStorage.getItem('@schuber_drop_location');

            if (storedParentName) setParentName(storedParentName);
            if (storedParentEmail) setParentEmail(storedParentEmail);
            if (storedParentPhone) setParentPhone(storedParentPhone);
            if (storedChildName) {
              setChildName(storedChildName);
              setAlerts(getDefaultAlerts(storedChildName));
            }
            if (storedChildClass) setChildClass(storedChildClass);
            if (storedChildAge) setChildAge(storedChildAge);
            if (storedNumberOfChildren) setNumberOfChildren(storedNumberOfChildren);
            if (storedChildSchool) setChildSchool(storedChildSchool);
            if (storedPickupLocation) setPickupLocation(storedPickupLocation);
            if (storedDropLocation) setDropLocation(storedDropLocation);
          }

          setIsLoggedIn(true);
          await AsyncStorage.setItem('@schuber_is_logged_in', 'true');
        } else {
          // User is signed out, clear local cache details but keep theme
          setIsLoggedIn(false);
          await AsyncStorage.setItem('@schuber_is_logged_in', 'false');
        }
      } catch (e) {
        console.error('Error handling auth state change', e);
      } finally {
        setIsLoading(false);
      }
    });

    async function loadTheme() {
      try {
        const storedTheme = await AsyncStorage.getItem('@schuber_theme_mode');
        if (storedTheme === 'light' || storedTheme === 'dark') {
          setThemeModeState(storedTheme);
        } else {
          setThemeModeState('light');
        }
      } catch (e) {
        console.error('Failed to load theme', e);
      }
    }
    loadTheme();

    return () => unsubscribe();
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

  const login = async (email: string, password: string) => {
    try {
      resetStateToDefaults();
      // Sign in via Firebase Auth
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      // Fetch details from Firestore immediately
      const userDocRef = doc(db, 'users', firebaseUser.uid);
      let userData: any = null;
      let docFetched = false;

      try {
        const userDocSnap = await getDoc(userDocRef);
        if (userDocSnap.exists()) {
          userData = userDocSnap.data();
          docFetched = true;
        }
      } catch (firestoreError) {
        console.warn('Firestore fetch failed during login:', firestoreError);
      }

      let finalName = '';
      let finalEmail = email;
      let finalPhone = '';
      let finalChildName = 'Liam Jenkins';
      let finalChildClass = 'Class 4-B';
      let finalChildAge = '9';
      let finalNumberOfChildren = '1';
      let finalChildSchool = 'Oakridge International School';
      let finalPickupLocation = 'Green Glen Layout, Sector 3';
      let finalDropLocation = 'Oakridge Campus, Gate 2';

      if (docFetched && userData) {
        finalName = userData.parentName || '';
        finalPhone = userData.phone || '';
        finalChildName = userData.childName || 'Liam Jenkins';
        finalChildClass = userData.childClass || 'Class 4-B';
        finalChildAge = userData.childAge || '9';
        finalNumberOfChildren = userData.numberOfChildren || '1';
        finalChildSchool = userData.childSchool || 'Oakridge International School';
        finalPickupLocation = userData.pickupLocation || 'Green Glen Layout, Sector 3';
        finalDropLocation = userData.dropLocation || 'Oakridge Campus, Gate 2';
      }

      if (!finalName) {
        const parentNameVal = email.split('@')[0] || 'Parent';
        finalName = parentNameVal.charAt(0).toUpperCase() + parentNameVal.slice(1);
      }

      setParentName(finalName);
      setParentEmail(finalEmail);
      setParentPhone(finalPhone);
      setChildName(finalChildName);
      setChildClass(finalChildClass);
      setChildAge(finalChildAge);
      setNumberOfChildren(finalNumberOfChildren);
      setChildSchool(finalChildSchool);
      setPickupLocation(finalPickupLocation);
      setDropLocation(finalDropLocation);
      setIsLoggedIn(true);

      await AsyncStorage.setItem('@schuber_is_logged_in', 'true');
      await AsyncStorage.setItem('@schuber_parent_name', finalName);
      await AsyncStorage.setItem('@schuber_parent_email', finalEmail);
      await AsyncStorage.setItem('@schuber_parent_phone', finalPhone);
      await AsyncStorage.setItem('@schuber_child_name', finalChildName);
      await AsyncStorage.setItem('@schuber_child_class', finalChildClass);
      await AsyncStorage.setItem('@schuber_child_age', finalChildAge);
      await AsyncStorage.setItem('@schuber_number_of_children', finalNumberOfChildren);
      await AsyncStorage.setItem('@schuber_child_school', finalChildSchool);
      await AsyncStorage.setItem('@schuber_pickup_location', finalPickupLocation);
      await AsyncStorage.setItem('@schuber_drop_location', finalDropLocation);
    } catch (e) {
      console.error('Failed to login via Firebase', e);
      throw e;
    }
  };

  const signup = async (name: string, email: string, phone: string, cName: string, cClass: string, cAge: string, numChildren: string, cSchool: string, pickup: string, drop: string, password: string) => {
    try {
      resetStateToDefaults(cName);

      // Create user via Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      // Save details to Firestore
      try {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        await setDoc(userDocRef, {
          parentName: name,
          email: email,
          phone: phone,
          childName: cName,
          childClass: cClass,
          childAge: cAge,
          numberOfChildren: numChildren,
          childSchool: cSchool,
          pickupLocation: pickup,
          dropLocation: drop,
          createdAt: new Date().toISOString(),
          memberSince: 'July 2026',
          subscriptionActive: true,
        });
      } catch (firestoreError) {
        console.warn('Firestore write failed during signup (possibly offline):', firestoreError);
      }

      setParentName(name);
      setParentEmail(email);
      setParentPhone(phone);
      setChildName(cName);
      setChildClass(cClass);
      setChildAge(cAge);
      setNumberOfChildren(numChildren);
      setChildSchool(cSchool);
      setPickupLocation(pickup);
      setDropLocation(drop);
      setIsLoggedIn(true);

      await AsyncStorage.setItem('@schuber_is_logged_in', 'true');
      await AsyncStorage.setItem('@schuber_parent_name', name);
      await AsyncStorage.setItem('@schuber_parent_email', email);
      await AsyncStorage.setItem('@schuber_parent_phone', phone);
      await AsyncStorage.setItem('@schuber_child_name', cName);
      await AsyncStorage.setItem('@schuber_child_class', cClass);
      await AsyncStorage.setItem('@schuber_child_age', cAge);
      await AsyncStorage.setItem('@schuber_number_of_children', numChildren);
      await AsyncStorage.setItem('@schuber_child_school', cSchool);
      await AsyncStorage.setItem('@schuber_pickup_location', pickup);
      await AsyncStorage.setItem('@schuber_drop_location', drop);

      setAlerts([
        {
          id: Date.now().toString(),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          title: 'Account Created',
          message: 'Welcome to Schuber parent portal. Safety first, always.',
          type: 'info',
        },
        ...getDefaultAlerts(cName),
      ]);
    } catch (e) {
      console.error('Failed to signup via Firebase', e);
      throw e;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setIsLoggedIn(false);
      setSosTriggered(false);

      await AsyncStorage.removeItem('@schuber_is_logged_in');
      await AsyncStorage.removeItem('@schuber_parent_name');
      await AsyncStorage.removeItem('@schuber_parent_email');
      await AsyncStorage.removeItem('@schuber_parent_phone');
      await AsyncStorage.removeItem('@schuber_child_name');
      await AsyncStorage.removeItem('@schuber_child_class');

      resetStateToDefaults();
    } catch (e) {
      console.error('Failed to clear login session', e);
    }
  };

  const updateProfile = async (name: string, email: string, phone: string, cName: string, cClass: string, cAge: string, numChildren: string, cSchool: string, pickup: string, drop: string) => {
    try {
      setParentName(name);
      setParentEmail(email);
      setParentPhone(phone);
      setChildName(cName);
      setChildClass(cClass);
      setChildAge(cAge);
      setNumberOfChildren(numChildren);
      setChildSchool(cSchool);
      setPickupLocation(pickup);
      setDropLocation(drop);

      await AsyncStorage.setItem('@schuber_parent_name', name);
      await AsyncStorage.setItem('@schuber_parent_email', email);
      await AsyncStorage.setItem('@schuber_parent_phone', phone);
      await AsyncStorage.setItem('@schuber_child_name', cName);
      await AsyncStorage.setItem('@schuber_child_class', cClass);
      await AsyncStorage.setItem('@schuber_child_age', cAge);
      await AsyncStorage.setItem('@schuber_number_of_children', numChildren);
      await AsyncStorage.setItem('@schuber_child_school', cSchool);
      await AsyncStorage.setItem('@schuber_pickup_location', pickup);
      await AsyncStorage.setItem('@schuber_drop_location', drop);

      // Update in Firestore if logged in
      if (auth.currentUser) {
        try {
          const userDocRef = doc(db, 'users', auth.currentUser.uid);
          await updateDoc(userDocRef, {
            parentName: name,
            email: email,
            phone: phone,
            childName: cName,
            childClass: cClass,
            childAge: cAge,
            numberOfChildren: numChildren,
            childSchool: cSchool,
            pickupLocation: pickup,
            dropLocation: drop
          });
        } catch (firestoreError) {
          console.warn('Firestore update failed (possibly offline):', firestoreError);
        }
      }

      addAlert('Profile Updated', 'Your profile details have been updated.', 'info');
    } catch (e) {
      console.error('Failed to update profile details', e);
      throw e;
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
        childAge,
        numberOfChildren,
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
