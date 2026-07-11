import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SchuberLogo from '../components/SchuberLogo';
import { useApp } from '../context/AppContext';

interface SignupScreenProps {
  onNavigate: (screen: 'login' | 'welcome' | 'home') => void;
}

export default function SignupScreen({ onNavigate }: SignupScreenProps) {
  const { signup, colors, currentTheme } = useApp();
  const insets = useSafeAreaInsets();

  const [parentName, setParentName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [childName, setChildName] = useState('');
  const [childClass, setChildClass] = useState('');
  const [childAge, setChildAge] = useState('');
  const [numberOfChildren, setNumberOfChildren] = useState('');
  const [childSchool, setChildSchool] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!parentName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!phone.trim()) {
      setError('Please enter your mobile phone number.');
      return;
    }
    if (phone.trim().length !== 10) {
      setError('Phone number must be exactly 10 digits.');
      return;
    }
    if (!childName.trim()) {
      setError('Please enter your child\'s name.');
      return;
    }
    if (!childClass.trim()) {
      setError('Please specify your child\'s class (e.g. Class 4-B).');
      return;
    }
    if (!childAge.trim()) {
      setError('Please enter your child\'s age.');
      return;
    }
    if (isNaN(Number(childAge)) || Number(childAge) <= 0 || Number(childAge) > 25) {
      setError('Please enter a valid age for your child.');
      return;
    }
    if (!numberOfChildren.trim()) {
      setError('Please enter the number of children enrolled.');
      return;
    }
    if (isNaN(Number(numberOfChildren)) || Number(numberOfChildren) <= 0 || Number(numberOfChildren) > 20) {
      setError('Please enter a valid number of children.');
      return;
    }
    if (!childSchool.trim()) {
      setError('Please enter your child\'s school name.');
      return;
    }
    if (!pickupLocation.trim()) {
      setError('Please enter a pickup location.');
      return;
    }
    if (!dropLocation.trim()) {
      setError('Please enter a drop location.');
      return;
    }
    if (!password.trim()) {
      setError('Please create a secure password.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await signup(
        parentName.trim(),
        email.trim(),
        phone.trim(),
        childName.trim(),
        childClass.trim(),
        childAge.trim(),
        numberOfChildren.trim(),
        childSchool.trim(),
        pickupLocation.trim(),
        dropLocation.trim(),
        password.trim()
      );
      setLoading(false);
      onNavigate('home');
    } catch (e: any) {
      setLoading(false);
      let msg = 'Registration failed. Please try again.';
      if (e && e.code === 'auth/email-already-in-use') {
        msg = 'The email address is already in use by another account.';
      } else if (e && e.code === 'auth/invalid-email') {
        msg = 'Please enter a valid email address.';
      } else if (e && e.code === 'auth/weak-password') {
        msg = 'The password is too weak. Please use at least 6 characters.';
      } else if (e && e.code === 'auth/operation-not-allowed') {
        msg = 'Email/Password sign-up is not enabled. Please enable it in the Firebase console.';
      } else if (e && e.message) {
        msg = e.message;
      }
      setError(msg);
    }
  };

  const isDark = currentTheme === 'dark';

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">

          {/* Back Button */}
          <View style={styles.headerRow}>
            <TouchableOpacity
              style={[styles.backButton, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}
              onPress={() => onNavigate('welcome')}
            >
              <Ionicons name="arrow-back" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Logo Heading */}
          <View style={styles.logoSection}>
            <SchuberLogo size="small" showTagline={false} />
            <Text style={[styles.headerText, { color: colors.text }]}>Parent Registration</Text>
            <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>Create account to track private school vans</Text>
          </View>

          {/* Errors display */}
          {error ? (
            <View style={[styles.errorAlert, { backgroundColor: colors.dangerBg, borderColor: colors.danger }]}>
              <Ionicons name="alert-circle" size={18} color={colors.danger} style={{ marginRight: 6 }} />
              <Text style={[styles.errorAlertText, { color: colors.danger }]}>{error}</Text>
            </View>
          ) : null}

          {/* Form */}
          <View style={styles.formContainer}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Parent Account Details</Text>

            {/* Parent Name */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Full Name</Text>
              <View style={[styles.inputWrapper, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder }]}>
                <Ionicons name="person-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  placeholder="Parent's Name"
                  placeholderTextColor={colors.textSecondary}
                  value={parentName}
                  onChangeText={(txt) => {
                    setParentName(txt);
                    setError('');
                  }}
                  style={[styles.textInput, { color: colors.text }]}
                />
              </View>
            </View>

            {/* Parent Email */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Email Address</Text>
              <View style={[styles.inputWrapper, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder }]}>
                <Ionicons name="mail-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  placeholder="e.g. sarah.j@example.com"
                  placeholderTextColor={colors.textSecondary}
                  value={email}
                  onChangeText={(txt) => {
                    setEmail(txt);
                    setError('');
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={[styles.textInput, { color: colors.text }]}
                />
              </View>
            </View>

            {/* Parent Phone */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Phone Number</Text>
              <View style={[styles.inputWrapper, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder }]}>
                <Ionicons name="phone-portrait-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  placeholder="e.g. 9876543210 (10 digits)"
                  placeholderTextColor={colors.textSecondary}
                  value={phone}
                  onChangeText={(txt) => {
                    // Only allow numbers and limit input
                    const cleanTxt = txt.replace(/[^0-9]/g, '');
                    setPhone(cleanTxt);
                    setError('');
                  }}
                  keyboardType="numeric"
                  maxLength={10}
                  style={[styles.textInput, { color: colors.text }]}
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Create Password</Text>
              <View style={[styles.inputWrapper, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder }]}>
                <Ionicons name="lock-closed-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  placeholder="At least 6 characters"
                  placeholderTextColor={colors.textSecondary}
                  value={password}
                  onChangeText={(txt) => {
                    setPassword(txt);
                    setError('');
                  }}
                  secureTextEntry={!showPassword}
                  style={[styles.textInput, { color: colors.text }]}
                />
                <TouchableOpacity 
                  onPress={() => setShowPassword(!showPassword)}
                  style={{ padding: 4 }}
                >
                  <Ionicons 
                    name={showPassword ? "eye-off-outline" : "eye-outline"} 
                    size={20} 
                    color={colors.textSecondary} 
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Student Details</Text>

            {/* Student Name */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Child's Full Name</Text>
              <View style={[styles.inputWrapper, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder }]}>
                <Ionicons name="school-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  placeholder="Student's Name"
                  placeholderTextColor={colors.textSecondary}
                  value={childName}
                  onChangeText={(txt) => {
                    setChildName(txt);
                    setError('');
                  }}
                  style={[styles.textInput, { color: colors.text }]}
                />
              </View>
            </View>

            {/* Student Class */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Grade / Class</Text>
              <View style={[styles.inputWrapper, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder }]}>
                <Ionicons name="ribbon-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  placeholder="e.g. Class 4-B"
                  placeholderTextColor={colors.textSecondary}
                  value={childClass}
                  onChangeText={(txt) => {
                    setChildClass(txt);
                    setError('');
                  }}
                  style={[styles.textInput, { color: colors.text }]}
                />
              </View>
            </View>

            {/* Student Age */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Child's Age</Text>
              <View style={[styles.inputWrapper, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder }]}>
                <Ionicons name="balloon-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  placeholder="e.g. 9"
                  placeholderTextColor={colors.textSecondary}
                  value={childAge}
                  onChangeText={(txt) => {
                    const cleanTxt = txt.replace(/[^0-9]/g, '');
                    setChildAge(cleanTxt);
                    setError('');
                  }}
                  keyboardType="numeric"
                  maxLength={2}
                  style={[styles.textInput, { color: colors.text }]}
                />
              </View>
            </View>

            {/* Number of Children */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Number of Children Enrolled</Text>
              <View style={[styles.inputWrapper, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder }]}>
                <Ionicons name="people-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  placeholder="e.g. 1"
                  placeholderTextColor={colors.textSecondary}
                  value={numberOfChildren}
                  onChangeText={(txt) => {
                    const cleanTxt = txt.replace(/[^0-9]/g, '');
                    setNumberOfChildren(cleanTxt);
                    setError('');
                  }}
                  keyboardType="numeric"
                  maxLength={2}
                  style={[styles.textInput, { color: colors.text }]}
                />
              </View>
            </View>

            {/* School Name */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>School Academy</Text>
              <View style={[styles.inputWrapper, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder }]}>
                <Ionicons name="business-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  placeholder="e.g. Oakridge International School"
                  placeholderTextColor={colors.textSecondary}
                  value={childSchool}
                  onChangeText={(txt) => {
                    setChildSchool(txt);
                    setError('');
                  }}
                  style={[styles.textInput, { color: colors.text }]}
                />
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Transport Details</Text>

            {/* Pickup Location */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Pickup Location</Text>
              <View style={[styles.inputWrapper, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder }]}>
                <Ionicons name="home-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  placeholder="e.g. Green Glen Layout, Sector 3"
                  placeholderTextColor={colors.textSecondary}
                  value={pickupLocation}
                  onChangeText={(txt) => {
                    setPickupLocation(txt);
                    setError('');
                  }}
                  style={[styles.textInput, { color: colors.text }]}
                />
              </View>
            </View>

            {/* Drop Location */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Drop Location</Text>
              <View style={[styles.inputWrapper, { backgroundColor: colors.inputBg, borderColor: colors.inputBorder }]}>
                <Ionicons name="flag-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  placeholder="e.g. Oakridge Campus, Gate 2"
                  placeholderTextColor={colors.textSecondary}
                  value={dropLocation}
                  onChangeText={(txt) => {
                    setDropLocation(txt);
                    setError('');
                  }}
                  style={[styles.textInput, { color: colors.text }]}
                />
              </View>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={[styles.btnSubmit, { backgroundColor: colors.primary }, loading && styles.btnSubmitDisabled]}
              activeOpacity={0.8}
              onPress={handleSignup}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#000000" size="small" />
              ) : (
                <Text style={styles.btnSubmitText}>Create Account</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Navigate back to Sign in */}
          <View style={styles.footerContainer}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>Already have an account? </Text>
            <TouchableOpacity onPress={() => onNavigate('login')}>
              <Text style={[styles.footerLink, { color: colors.text }]}>Sign In</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 10,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  headerText: {
    fontSize: 22,
    fontWeight: '800',
    marginTop: 8,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 16,
    marginTop: 10,
  },
  divider: {
    height: 1,
    marginVertical: 20,
  },
  errorAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    marginBottom: 18,
    borderWidth: 1,
  },
  errorAlertText: {
    fontSize: 12,
    fontWeight: '600',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
  },
  inputIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
  },
  btnSubmit: {
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  btnSubmitDisabled: {
    opacity: 0.7,
  },
  btnSubmitText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000000',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  footerText: {
    fontSize: 13,
  },
  footerLink: {
    fontSize: 13,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
