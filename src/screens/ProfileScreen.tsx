import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp, ThemeMode } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

interface ProfileScreenProps {
  onNavigate: (screen: 'home') => void;
}

export default function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const {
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
    updateProfile,
    activateSubscription,
    logout,
    colors,
    themeMode,
    currentTheme,
    setThemeMode,
  } = useApp();

  const insets = useSafeAreaInsets();

  // Modal States
  const [editVisible, setEditVisible] = useState(false);
  const [planVisible, setPlanVisible] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [themePickerVisible, setThemePickerVisible] = useState(false);

  const isTabBarVisible = !editVisible && !planVisible && !passwordVisible && !themePickerVisible;

  // Edit Profile Form State
  const [editName, setEditName] = useState(parentName);
  const [editEmail, setEditEmail] = useState(parentEmail);
  const [editPhone, setEditPhone] = useState(parentPhone);
  const [editChildName, setEditChildName] = useState(childName);
  const [editChildClass, setEditChildClass] = useState(childClass);

  // Change Password Form State
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Payment Simulation State
  const [paymentStep, setPaymentStep] = useState<'idle' | 'app_select' | 'processing' | 'success'>('idle');
  const [selectedUPIApp, setSelectedUPIApp] = useState('');

  const handleEditSave = async () => {
    if (!editName.trim() || !editEmail.trim() || !editPhone.trim() || !editChildName.trim() || !editChildClass.trim()) {
      Alert.alert('Validation Error', 'All profile and student fields are required.');
      return;
    }
    await updateProfile(editName, editEmail, editPhone, editChildName, editChildClass);
    setEditVisible(false);
    Alert.alert('Profile Saved', 'Your changes have been saved successfully.');
  };

  const handlePasswordChange = () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert('Error', 'Please fill out all fields.');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'New passwords do not match.');
      return;
    }
    if (newPassword.length < 6) {
      Alert.alert('Error', 'New password must be at least 6 characters.');
      return;
    }

    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordVisible(false);
    Alert.alert('Success', 'Password updated successfully.');
  };

  const startUPISubscription = () => {
    setPaymentStep('app_select');
  };

  const selectUPIApp = (app: string) => {
    setSelectedUPIApp(app);
    setPaymentStep('processing');
    
    setTimeout(() => {
      setPaymentStep('success');
      activateSubscription();
    }, 2000);
  };

  const resetPaymentSimulator = () => {
    setPaymentStep('idle');
    setSelectedUPIApp('');
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out from Schuber?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
          },
        },
      ]
    );
  };

  const isDark = currentTheme === 'dark';

  const getThemeLabel = (mode: ThemeMode) => {
    switch (mode) {
      case 'light':
        return 'Light Theme';
      case 'dark':
        return 'Dark Theme';
      default:
        return 'Light Theme';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header (Pushed down safely below status bar) */}
      <View style={[styles.topHeader, { paddingTop: insets.top, borderBottomColor: colors.border, backgroundColor: colors.card }]}>
        <View style={styles.topHeaderContent}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>My Profile</Text>
          <TouchableOpacity 
            style={[styles.logoutIconButton, { backgroundColor: colors.dangerBg }]} 
            onPress={handleLogout}
            activeOpacity={0.7}
          >
            <Ionicons name="log-out" size={20} color={colors.danger} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Profile Card Summary */}
        <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.avatarLarge, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>{parentName.substring(0, 2).toUpperCase()}</Text>
          </View>
          <Text style={[styles.parentNameText, { color: colors.text }]}>{parentName}</Text>
          <Text style={[styles.parentEmailText, { color: colors.textSecondary }]}>{parentEmail}</Text>
          <View style={[styles.memberBadge, { backgroundColor: colors.backgroundElement }]}>
            <Text style={[styles.memberBadgeText, { color: colors.textSecondary }]}>Member since {memberSince}</Text>
          </View>
        </View>

        {/* Section: Contact details */}
        <View style={styles.infoSection}>
          <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>Personal Contact Details</Text>
          <View style={[styles.detailsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.detailRow, { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
              <Ionicons name="call-outline" size={18} color={colors.textSecondary} style={styles.rowIcon} />
              <View>
                <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>Mobile Number</Text>
                <Text style={[styles.rowValue, { color: colors.text }]}>{parentPhone}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Ionicons name="mail-outline" size={18} color={colors.textSecondary} style={styles.rowIcon} />
              <View>
                <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>Email Registered</Text>
                <Text style={[styles.rowValue, { color: colors.text }]}>{parentEmail}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Section: Child details */}
        <View style={styles.infoSection}>
          <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>Student & Ride Details</Text>
          <View style={[styles.detailsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.detailRow, { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
              <Ionicons name="school-outline" size={18} color={colors.textSecondary} style={styles.rowIcon} />
              <View>
                <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>Student Name & Class</Text>
                <Text style={[styles.rowValue, { color: colors.text }]}>
                  {childName} ({childClass})
                </Text>
              </View>
            </View>

            <View style={[styles.detailRow, { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
              <Ionicons name="business-outline" size={18} color={colors.textSecondary} style={styles.rowIcon} />
              <View>
                <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>School Academy</Text>
                <Text style={[styles.rowValue, { color: colors.text }]}>{childSchool}</Text>
              </View>
            </View>

            <View style={[styles.detailRow, { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
              <Ionicons name="home-outline" size={18} color={colors.textSecondary} style={styles.rowIcon} />
              <View>
                <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>Pickup Point</Text>
                <Text style={[styles.rowValue, { color: colors.text }]}>{pickupLocation}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Ionicons name="flag-outline" size={18} color={colors.textSecondary} style={styles.rowIcon} />
              <View>
                <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>Drop Gate</Text>
                <Text style={[styles.rowValue, { color: colors.text }]}>{dropLocation}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Section: Settings */}
        <View style={styles.infoSection}>
          <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>Account Settings</Text>
          <View style={[styles.actionsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            
            {/* Edit Profile */}
            <TouchableOpacity
              style={[styles.actionRow, { borderBottomWidth: 1, borderBottomColor: colors.border }]}
              onPress={() => {
                setEditName(parentName);
                setEditEmail(parentEmail);
                setEditPhone(parentPhone);
                setEditChildName(childName);
                setEditChildClass(childClass);
                setEditVisible(true);
              }}
            >
              <View style={styles.actionLeft}>
                <View style={[styles.actionIconWrapper, { backgroundColor: isDark ? '#0D2735' : '#E1F5FE' }]}>
                  <Ionicons name="create" size={18} color="#0288D1" />
                </View>
                <Text style={[styles.actionText, { color: colors.text }]}>Edit Profile</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </TouchableOpacity>

            {/* View Plan */}
            <TouchableOpacity style={[styles.actionRow, { borderBottomWidth: 1, borderBottomColor: colors.border }]} onPress={() => setPlanVisible(true)}>
              <View style={styles.actionLeft}>
                <View
                  style={[
                    styles.actionIconWrapper,
                    { backgroundColor: subscriptionActive ? colors.successBg : colors.dangerBg },
                  ]}
                >
                  <Ionicons name="card" size={18} color={subscriptionActive ? colors.success : colors.danger} />
                </View>
                <View>
                  <Text style={[styles.actionText, { color: colors.text }]}>View Subscription Plan</Text>
                  <Text style={[styles.actionSubText, { color: colors.textSecondary }]}>
                    {subscriptionActive ? 'Active • ₹1,200/mo' : 'Expired • Needs Renewal'}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </TouchableOpacity>

            {/* App Theme switch */}
            <TouchableOpacity style={[styles.actionRow, { borderBottomWidth: 1, borderBottomColor: colors.border }]} onPress={() => setThemePickerVisible(true)}>
              <View style={styles.actionLeft}>
                <View style={[styles.actionIconWrapper, { backgroundColor: isDark ? '#2C2C2E' : '#ECEFF1' }]}>
                  <Ionicons name="color-palette" size={18} color={isDark ? colors.primary : '#455A64'} />
                </View>
                <View>
                  <Text style={[styles.actionText, { color: colors.text }]}>App Theme</Text>
                  <Text style={[styles.actionSubText, { color: colors.textSecondary }]}>
                    {getThemeLabel(themeMode)}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </TouchableOpacity>

            {/* Change Password */}
            <TouchableOpacity style={styles.actionRow} onPress={() => setPasswordVisible(true)}>
              <View style={styles.actionLeft}>
                <View style={[styles.actionIconWrapper, { backgroundColor: isDark ? '#3C2F0F' : '#FFF9C4' }]}>
                  <Ionicons name="key" size={18} color={isDark ? '#FFD54F' : '#F57F17'} />
                </View>
                <Text style={[styles.actionText, { color: colors.text }]}>Change Password</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </TouchableOpacity>

          </View>
        </View>

        {/* Large Prominent Logout Button at the bottom */}
        <TouchableOpacity 
          style={[styles.btnBottomLogout, { borderColor: colors.danger }]}
          activeOpacity={0.8}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.danger} style={{ marginRight: 8 }} />
          <Text style={[styles.btnBottomLogoutText, { color: colors.danger }]}>Logout Session</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Edit Profile Modal */}
      {editVisible && (
        <View style={[StyleSheet.absoluteFill, { zIndex: 1000 }]}>
          <View style={[styles.modalOverlay, { backgroundColor: isDark ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.4)' }]}>
            <View style={[styles.modalContent, { backgroundColor: colors.card, paddingBottom: insets.bottom || 20 }]}>
              <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
                <Text style={[styles.modalHeading, { color: colors.text }]}>Edit Account Details</Text>
                <TouchableOpacity onPress={() => setEditVisible(false)}>
                  <Ionicons name="close" size={24} color={colors.text} />
                </TouchableOpacity>
              </View>

              <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
                <Text style={[styles.inputLabel, { color: colors.text }]}>Parent Full Name</Text>
                <TextInput style={[styles.modalInput, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder, color: colors.text }]} value={editName} onChangeText={setEditName} />

                <Text style={[styles.inputLabel, { color: colors.text }]}>Parent Email</Text>
                <TextInput
                  style={[styles.modalInput, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder, color: colors.text }]}
                  value={editEmail}
                  onChangeText={setEditEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <Text style={[styles.inputLabel, { color: colors.text }]}>Parent Phone Number</Text>
                <TextInput
                  style={[styles.modalInput, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder, color: colors.text }]}
                  value={editPhone}
                  onChangeText={setEditPhone}
                  keyboardType="phone-pad"
                />

                <Text style={[styles.inputLabel, { color: colors.text }]}>Child Full Name</Text>
                <TextInput style={[styles.modalInput, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder, color: colors.text }]} value={editChildName} onChangeText={setEditChildName} />

                <Text style={[styles.inputLabel, { color: colors.text }]}>Child Class / Grade</Text>
                <TextInput style={[styles.modalInput, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder, color: colors.text }]} value={editChildClass} onChangeText={setEditChildClass} />

                <TouchableOpacity style={[styles.modalSubmitBtn, { backgroundColor: colors.primary }]} onPress={handleEditSave}>
                  <Text style={styles.modalSubmitText}>Save Profile Changes</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </View>
        </View>
      )}

      {/* Change Password Modal */}
      {passwordVisible && (
        <View style={[StyleSheet.absoluteFill, { zIndex: 1000 }]}>
          <View style={[styles.modalOverlay, { backgroundColor: isDark ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.4)' }]}>
            <View style={[styles.modalContent, { backgroundColor: colors.card, paddingBottom: insets.bottom || 20 }]}>
              <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
                <Text style={[styles.modalHeading, { color: colors.text }]}>Update Security Password</Text>
                <TouchableOpacity onPress={() => setPasswordVisible(false)}>
                  <Ionicons name="close" size={24} color={colors.text} />
                </TouchableOpacity>
              </View>

              <View style={{ paddingBottom: 30 }}>
                <Text style={[styles.inputLabel, { color: colors.text }]}>Current Password</Text>
                <TextInput
                  style={[styles.modalInput, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder, color: colors.text }]}
                  secureTextEntry
                  value={oldPassword}
                  onChangeText={setOldPassword}
                  placeholder="Enter current password"
                  placeholderTextColor={colors.textSecondary}
                />

                <Text style={[styles.inputLabel, { color: colors.text }]}>New Password</Text>
                <TextInput
                  style={[styles.modalInput, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder, color: colors.text }]}
                  secureTextEntry
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder="Enter at least 6 characters"
                  placeholderTextColor={colors.textSecondary}
                />

                <Text style={[styles.inputLabel, { color: colors.text }]}>Confirm New Password</Text>
                <TextInput
                  style={[styles.modalInput, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder, color: colors.text }]}
                  secureTextEntry
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Verify new password"
                  placeholderTextColor={colors.textSecondary}
                />

                <TouchableOpacity style={[styles.modalSubmitBtn, { backgroundColor: colors.primary }]} onPress={handlePasswordChange}>
                  <Text style={styles.modalSubmitText}>Update Password</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* Theme Picker Modal */}
      {themePickerVisible && (
        <View style={[StyleSheet.absoluteFill, { zIndex: 1000 }]}>
          <View style={[styles.modalOverlay, { backgroundColor: isDark ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.4)' }]}>
            <View style={[styles.modalContent, { backgroundColor: colors.card, paddingBottom: insets.bottom || 20 }]}>
              <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
                <Text style={[styles.modalHeading, { color: colors.text }]}>Choose App Theme</Text>
                <TouchableOpacity onPress={() => setThemePickerVisible(false)}>
                  <Ionicons name="close" size={24} color={colors.text} />
                </TouchableOpacity>
              </View>

              <View style={{ paddingBottom: 30, gap: 10 }}>
                <TouchableOpacity
                  style={[styles.themeOptionRow, { backgroundColor: colors.backgroundElement }, themeMode === 'light' && styles.themeOptionRowActive]}
                  onPress={() => {
                    setThemeMode('light');
                    setThemePickerVisible(false);
                  }}
                >
                  <Ionicons name="sunny-outline" size={20} color={colors.text} style={{ marginRight: 12 }} />
                  <Text style={[styles.themeOptionText, { color: colors.text }]}>Light Theme</Text>
                  {themeMode === 'light' && <Ionicons name="checkmark" size={20} color={colors.tabActive} />}
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.themeOptionRow, { backgroundColor: colors.backgroundElement }, themeMode === 'dark' && styles.themeOptionRowActive]}
                  onPress={() => {
                    setThemeMode('dark');
                    setThemePickerVisible(false);
                  }}
                >
                  <Ionicons name="moon-outline" size={20} color={colors.text} style={{ marginRight: 12 }} />
                  <Text style={[styles.themeOptionText, { color: colors.text }]}>Dark Theme</Text>
                  {themeMode === 'dark' && <Ionicons name="checkmark" size={20} color={colors.tabActive} />}
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* Subscription & UPI simulation Modal */}
      {planVisible && (
        <View style={[StyleSheet.absoluteFill, { zIndex: 1000 }]}>
          <View style={[styles.modalOverlay, { backgroundColor: isDark ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.4)' }]}>
            <View style={[styles.modalContent, { backgroundColor: colors.card, paddingBottom: insets.bottom || 20 }]}>
              <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
                <Text style={[styles.modalHeading, { color: colors.text }]}>Subscription Plan</Text>
                <TouchableOpacity
                  onPress={() => {
                    setPlanVisible(false);
                    resetPaymentSimulator();
                  }}
                >
                  <Ionicons name="close" size={24} color={colors.text} />
                </TouchableOpacity>
              </View>

              <View style={{ paddingBottom: 40 }}>
                {paymentStep === 'idle' && (
                  <View>
                    <View style={[styles.planCard, { borderColor: colors.primary }]}>
                      <Text style={styles.planHeader}>Monthly Tracking Plan</Text>
                      <Text style={styles.planTitle}>{subscriptionPlan}</Text>
                      <Text style={styles.planCost}>₹1,200/month</Text>
                      <Text style={styles.planFeatures}>
                        ✓ Live GPS Tracking • ✓ verified Trust Score™ • ✓ SOS Button • ✓ Arriving Alerts
                      </Text>
                    </View>

                    <View style={[styles.statusBox, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
                      <Text style={[styles.statusLabel, { color: colors.textSecondary }]}>Current Status:</Text>
                      <View style={styles.statusRow}>
                        <View
                          style={[
                            styles.statusDot,
                            { backgroundColor: subscriptionActive ? colors.success : colors.danger },
                          ]}
                        />
                        <Text style={[styles.statusTextValue, { color: colors.text }]}>
                          {subscriptionActive
                            ? 'Active (Renewable in 30 Days)'
                            : 'Suspended (Renew now to track van)'}
                        </Text>
                      </View>
                    </View>

                    <TouchableOpacity style={[styles.upiBtn, { backgroundColor: colors.primary }]} onPress={startUPISubscription}>
                      <Ionicons name="wallet-outline" size={18} color="#000" style={{ marginRight: 6 }} />
                      <Text style={styles.upiBtnText}>
                        {subscriptionActive ? 'Simulate Renewal Payment' : 'Pay ₹1,200 via UPI'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}

                {paymentStep === 'app_select' && (
                  <View>
                    <Text style={[styles.upiAppHeading, { color: colors.text }]}>Select UPI Payment App</Text>
                    <Text style={[styles.upiAppSub, { color: colors.textSecondary }]}>Choose an app on your phone to complete simulation:</Text>
                    
                    <View style={styles.upiAppList}>
                      <TouchableOpacity style={[styles.upiAppRow, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]} onPress={() => selectUPIApp('Google Pay')}>
                        <Ionicons name="wallet-outline" size={24} color="#4285F4" style={{ marginRight: 12 }} />
                        <Text style={[styles.upiAppName, { color: colors.text }]}>Google Pay (GPay)</Text>
                        <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
                      </TouchableOpacity>

                      <TouchableOpacity style={[styles.upiAppRow, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]} onPress={() => selectUPIApp('PhonePe')}>
                        <Ionicons name="card-outline" size={24} color="#5E35B1" style={{ marginRight: 12 }} />
                        <Text style={[styles.upiAppName, { color: colors.text }]}>PhonePe</Text>
                        <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
                      </TouchableOpacity>

                      <TouchableOpacity style={[styles.upiAppRow, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]} onPress={() => selectUPIApp('Paytm UPI')}>
                        <Ionicons name="phone-portrait-outline" size={24} color="#00B0FF" style={{ marginRight: 12 }} />
                        <Text style={[styles.upiAppName, { color: colors.text }]}>Paytm UPI</Text>
                        <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
                      </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={[styles.upiBackBtn, { borderColor: colors.text }]} onPress={resetPaymentSimulator}>
                      <Text style={[styles.upiBackBtnText, { color: colors.text }]}>Back</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {paymentStep === 'processing' && (
                  <View style={styles.paymentCenter}>
                    <ActivityIndicator size="large" color={colors.primary} />
                    <Text style={[styles.paymentProcessingText, { color: colors.text }]}>
                      Requesting payment authorization from {selectedUPIApp}...
                    </Text>
                    <Text style={[styles.paymentSecuringText, { color: colors.textSecondary }]}>Secured via UPI Auto-Confirm</Text>
                  </View>
                )}

                {paymentStep === 'success' && (
                  <View style={styles.paymentCenter}>
                    <Ionicons name="checkmark-circle" size={56} color={colors.success} style={{ marginBottom: 12 }} />
                    <Text style={[styles.paymentSuccessText, { color: colors.success }]}>TRANSACTION SUCCESSFUL</Text>
                    <Text style={[styles.paymentSuccessSub, { color: colors.textSecondary }]}>
                      ₹1,200 debited successfully. Your Schuber monthly parent portal access has been renewed.
                    </Text>
                    
                    <TouchableOpacity
                      style={styles.successCloseBtn}
                      onPress={() => {
                        setPlanVisible(false);
                        resetPaymentSimulator();
                      }}
                    >
                      <Text style={styles.successCloseBtnText}>Done</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          </View>
        </View>
      )}

      {/* Sleek Bottom Navigation Tab Bar (Simulated) */}
      {isTabBarVisible && (
        <View style={[styles.bottomTabBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <TouchableOpacity style={styles.tabItem} activeOpacity={0.7} onPress={() => onNavigate('home')}>
            <Ionicons name="map-outline" size={22} color={colors.tabInactive} />
            <Text style={[styles.tabLabel, { color: colors.tabInactive }]}>Live Track</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabItem} activeOpacity={0.7}>
            <Ionicons name="person" size={22} color={colors.tabActive} />
            <Text style={[styles.tabLabel, { color: colors.tabActive, fontWeight: '700' }]}>My Profile</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topHeader: {
    borderBottomWidth: 1,
  },
  topHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  logoutIconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  summaryCard: {
    alignItems: 'center',
    borderRadius: 16,
    padding: 24,
    marginVertical: 16,
    borderWidth: 1,
  },
  avatarLarge: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#000000',
  },
  parentNameText: {
    fontSize: 18,
    fontWeight: '800',
  },
  parentEmailText: {
    fontSize: 13,
    marginTop: 4,
  },
  memberBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
    marginTop: 10,
  },
  memberBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  infoSection: {
    marginBottom: 20,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 8,
    paddingLeft: 4,
  },
  detailsCard: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowIcon: {
    marginRight: 14,
  },
  rowLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  actionsCard: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '700',
  },
  actionSubText: {
    fontSize: 10,
    marginTop: 2,
  },
  btnBottomLogout: {
    marginTop: 10,
    marginBottom: 30,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  btnBottomLogoutText: {
    fontSize: 15,
    fontWeight: '700',
  },
  bottomTabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 64,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 6,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%',
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingBottom: 14,
    marginBottom: 16,
  },
  modalHeading: {
    fontSize: 18,
    fontWeight: '800',
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
    marginTop: 12,
  },
  modalInput: {
    borderWidth: 1.5,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 46,
    fontSize: 14,
  },
  modalSubmitBtn: {
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  modalSubmitText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000000',
  },
  planCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1.5,
  },
  planHeader: {
    color: '#FFC72C',
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  planTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 4,
  },
  planCost: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
    marginTop: 12,
  },
  planFeatures: {
    color: '#B0B4BA',
    fontSize: 10,
    marginTop: 10,
    lineHeight: 14,
  },
  statusBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusTextValue: {
    fontSize: 13,
    fontWeight: '700',
  },
  upiBtn: {
    height: 50,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  upiBtnText: {
    color: '#000000',
    fontWeight: '800',
    fontSize: 14,
  },
  upiAppHeading: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  upiAppSub: {
    fontSize: 12,
    marginBottom: 20,
  },
  upiAppList: {
    gap: 8,
    marginBottom: 20,
  },
  upiAppRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  upiAppName: {
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
  },
  upiBackBtn: {
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  upiBackBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  paymentCenter: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
  },
  paymentProcessingText: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 16,
    textAlign: 'center',
  },
  paymentSecuringText: {
    fontSize: 11,
    marginTop: 8,
  },
  paymentSuccessText: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  paymentSuccessSub: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginVertical: 12,
  },
  successCloseBtn: {
    backgroundColor: '#000000',
    paddingHorizontal: 36,
    paddingVertical: 12,
    borderRadius: 20,
    marginTop: 16,
  },
  successCloseBtnText: {
    color: '#FFC72C',
    fontWeight: '800',
    fontSize: 14,
  },
  themeOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
  },
  themeOptionRowActive: {
    borderWidth: 1.5,
    borderColor: '#FFC72C',
  },
  themeOptionText: {
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
  },
});
