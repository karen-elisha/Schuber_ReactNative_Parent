import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SchuberLogo from '../components/SchuberLogo';
import { useApp } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

interface WelcomeScreenProps {
  onNavigate: (screen: 'login' | 'signup') => void;
}

export default function WelcomeScreen({ onNavigate }: WelcomeScreenProps) {
  const { colors, currentTheme } = useApp();
  const insets = useSafeAreaInsets();

  const isDark = currentTheme === 'dark';

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Logo and Tagline Section */}
        <View style={styles.logoSection}>
          <SchuberLogo size="large" showTagline={false} />
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Parent Portal</Text>
        </View>

        {/* Safety First Value Cards */}
        <View style={styles.cardContainer}>
          <Text style={[styles.cardHeader, { color: colors.text }]}>Why Parents Trust Schuber</Text>

          {/* Proposition 1 */}
          <View style={[styles.propCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.iconContainer, { backgroundColor: isDark ? '#1C3022' : '#E8F5E9' }]}>
              <Ionicons name="location-outline" size={24} color={colors.success} />
            </View>
            <View style={styles.propTextContainer}>
              <Text style={[styles.propTitle, { color: colors.text }]}>Live GPS & Route Tracking</Text>
              <Text style={[styles.propDescription, { color: colors.textSecondary }]}>
                Monitor your child's van coordinates on an interactive route map with real-time ETA.
              </Text>
            </View>
          </View>

          {/* Proposition 2 */}
          <View style={[styles.propCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.iconContainer, { backgroundColor: isDark ? '#3C2F0F' : '#FFF9C4' }]}>
              <Ionicons name="shield-checkmark-outline" size={24} color={isDark ? '#FFD54F' : '#F57F17'} />
            </View>
            <View style={styles.propTextContainer}>
              <Text style={[styles.propTitle, { color: colors.text }]}>Verified Trust Score™</Text>
              <Text style={[styles.propDescription, { color: colors.textSecondary }]}>
                Every private driver is vetted, rated, and displays a safety scorecard built on transparency.
              </Text>
            </View>
          </View>

          {/* Proposition 3 */}
          <View style={[styles.propCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.iconContainer, { backgroundColor: isDark ? '#3C1F1F' : '#FFEBEE' }]}>
              <Ionicons name="notifications-outline" size={24} color={colors.danger} />
            </View>
            <View style={styles.propTextContainer}>
              <Text style={[styles.propTitle, { color: colors.text }]}>Instant Boarding Alerts</Text>
              <Text style={[styles.propDescription, { color: colors.textSecondary }]}>
                Receive immediate push notifications when your student boards the vehicle and arrives at school.
              </Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonSection}>
          <TouchableOpacity
            style={[styles.btnPrimary, { backgroundColor: colors.primary }]}
            activeOpacity={0.8}
            onPress={() => onNavigate('login')}
          >
            <Text style={styles.btnPrimaryText}>Get Started</Text>
            <Ionicons name="arrow-forward" size={18} color="#000000" style={styles.arrowIcon} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnSecondary}
            activeOpacity={0.8}
            onPress={() => onNavigate('signup')}
          >
            <Text style={[styles.btnSecondaryText, { color: colors.text }]}>New parent? Create Account</Text>
          </TouchableOpacity>
        </View>

        {/* Footer Tagline */}
        <Text style={[styles.footerTagline, { color: colors.textSecondary }]}>ScHUBer • safety first, always</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  logoSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 6,
  },
  cardContainer: {
    marginVertical: 20,
  },
  cardHeader: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  propCard: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  propTextContainer: {
    flex: 1,
  },
  propTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  propDescription: {
    fontSize: 12,
    lineHeight: 16,
  },
  buttonSection: {
    width: '100%',
    gap: 12,
    marginBottom: 20,
  },
  btnPrimary: {
    flexDirection: 'row',
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  btnPrimaryText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
  },
  arrowIcon: {
    marginLeft: 8,
  },
  btnSecondary: {
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnSecondaryText: {
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  footerTagline: {
    textAlign: 'center',
    fontSize: 11,
    fontStyle: 'italic',
    marginTop: 10,
  },
});
