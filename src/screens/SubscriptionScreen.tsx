import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

interface SubscriptionScreenProps {
  onNavigate: (screen: 'home' | 'profile') => void;
}

export default function SubscriptionScreen({ onNavigate }: SubscriptionScreenProps) {
  const {
    subscriptionActive,
    subscriptionPlan,
    activateSubscription,
    colors,
    currentTheme,
  } = useApp();

  const insets = useSafeAreaInsets();
  const isDark = currentTheme === 'dark';

  // Payment Simulation State
  const [paymentStep, setPaymentStep] = useState<'idle' | 'app_select' | 'processing' | 'success'>('idle');
  const [selectedUPIApp, setSelectedUPIApp] = useState('');

  // Dummy Transaction History
  const transactions = [
    { id: '1', date: 'July 10, 2026', amount: '₹1,200', status: 'Success', method: 'UPI (GPay)' },
    { id: '2', date: 'June 10, 2026', amount: '₹1,200', status: 'Success', method: 'UPI (PhonePe)' },
    { id: '3', date: 'May 10, 2026', amount: '₹1,200', status: 'Success', method: 'UPI (Paytm)' },
  ];

  const handleStartPayment = () => {
    setPaymentStep('app_select');
  };

  const handleSelectApp = (app: string) => {
    setSelectedUPIApp(app);
    setPaymentStep('processing');

    setTimeout(() => {
      setPaymentStep('success');
      activateSubscription();
    }, 2000);
  };

  const handleResetSimulator = () => {
    setPaymentStep('idle');
    setSelectedUPIApp('');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header */}
      <View style={[styles.topHeader, { paddingTop: insets.top, borderBottomColor: colors.border, backgroundColor: colors.card }]}>
        <View style={styles.topHeaderContent}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Subscription & Billing</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* UPI Simulator Views */}
        {paymentStep === 'idle' && (
          <View>
            {/* Status Card */}
            <View style={[styles.planCard, { backgroundColor: colors.card, borderColor: subscriptionActive ? colors.success : colors.danger }]}>
              <View style={styles.planHeaderRow}>
                <Text style={[styles.planHeader, { color: colors.textSecondary }]}>Active Plan</Text>
                <View style={[styles.statusBadge, { backgroundColor: subscriptionActive ? colors.successBg : colors.dangerBg }]}>
                  <Text style={[styles.statusBadgeText, { color: subscriptionActive ? colors.success : colors.danger }]}>
                    {subscriptionActive ? 'Active' : 'Expired'}
                  </Text>
                </View>
              </View>
              
              <Text style={[styles.planTitle, { color: colors.text }]}>{subscriptionPlan}</Text>
              <Text style={[styles.planCost, { color: colors.text }]}>₹1,200<Text style={styles.planCostSub}>/month</Text></Text>
              
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              
              <Text style={[styles.planValidity, { color: colors.textSecondary }]}>
                {subscriptionActive 
                  ? '✓ Renewal Date: August 10, 2026' 
                  : '⚠ Live tracking disabled. Please renew payment.'}
              </Text>
            </View>

            {/* Benefits Description */}
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Plan Benefits</Text>
              <View style={styles.benefitRow}>
                <Ionicons name="checkmark-circle" size={20} color={colors.success} style={{ marginRight: 10 }} />
                <Text style={[styles.benefitText, { color: colors.text }]}>Live GPS Route Tracking & ETA updates</Text>
              </View>
              <View style={styles.benefitRow}>
                <Ionicons name="checkmark-circle" size={20} color={colors.success} style={{ marginRight: 10 }} />
                <Text style={[styles.benefitText, { color: colors.text }]}>Verified driver trust ratings & profiles</Text>
              </View>
              <View style={styles.benefitRow}>
                <Ionicons name="checkmark-circle" size={20} color={colors.success} style={{ marginRight: 10 }} />
                <Text style={[styles.benefitText, { color: colors.text }]}>Smart push alerts (boarding, arrivals)</Text>
              </View>
            </View>

            {/* Payment Button */}
            <TouchableOpacity style={[styles.upiBtn, { backgroundColor: colors.primary }]} onPress={handleStartPayment}>
              <Ionicons name="wallet-outline" size={20} color="#000" style={{ marginRight: 8 }} />
              <Text style={styles.upiBtnText}>
                {subscriptionActive ? 'Simulate Renewal Payment' : 'Pay ₹1,200 via UPI'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {paymentStep === 'app_select' && (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, padding: 20 }]}>
            <Text style={[styles.upiAppHeading, { color: colors.text }]}>Select UPI Payment App</Text>
            <Text style={[styles.upiAppSub, { color: colors.textSecondary }]}>Choose a payment application to complete the simulation:</Text>
            
            <View style={styles.upiAppList}>
              <TouchableOpacity style={[styles.upiAppRow, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]} onPress={() => handleSelectApp('Google Pay')}>
                <Ionicons name="wallet-outline" size={24} color="#4285F4" style={{ marginRight: 12 }} />
                <Text style={[styles.upiAppName, { color: colors.text }]}>Google Pay (GPay)</Text>
                <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
              </TouchableOpacity>

              <TouchableOpacity style={[styles.upiAppRow, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]} onPress={() => handleSelectApp('PhonePe')}>
                <Ionicons name="card-outline" size={24} color="#5E35B1" style={{ marginRight: 12 }} />
                <Text style={[styles.upiAppName, { color: colors.text }]}>PhonePe</Text>
                <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
              </TouchableOpacity>

              <TouchableOpacity style={[styles.upiAppRow, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]} onPress={() => handleSelectApp('Paytm UPI')}>
                <Ionicons name="phone-portrait-outline" size={24} color="#00B0FF" style={{ marginRight: 12 }} />
                <Text style={[styles.upiAppName, { color: colors.text }]}>Paytm UPI</Text>
                <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={[styles.upiBackBtn, { borderColor: colors.border }]} onPress={handleResetSimulator}>
              <Text style={[styles.upiBackBtnText, { color: colors.text }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        )}

        {paymentStep === 'processing' && (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, padding: 30, alignItems: 'center' }]}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.paymentProcessingText, { color: colors.text }]}>
              Requesting authorization from {selectedUPIApp}...
            </Text>
            <Text style={[styles.paymentSecuringText, { color: colors.textSecondary }]}>Secured via UPI Auto-Confirm</Text>
          </View>
        )}

        {paymentStep === 'success' && (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, padding: 30, alignItems: 'center' }]}>
            <Ionicons name="checkmark-circle" size={56} color={colors.success} style={{ marginBottom: 12 }} />
            <Text style={[styles.paymentSuccessText, { color: colors.success }]}>TRANSACTION SUCCESSFUL</Text>
            <Text style={[styles.paymentSuccessSub, { color: colors.textSecondary }]}>
              ₹1,200 debited successfully. Your monthly tracking subscription has been renewed.
            </Text>
            
            <TouchableOpacity style={[styles.successCloseBtn, { backgroundColor: colors.primary }]} onPress={handleResetSimulator}>
              <Text style={styles.successCloseBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Transaction History Section */}
        {paymentStep === 'idle' && (
          <View style={styles.historySection}>
            <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>Billing & Invoices</Text>
            <View style={[styles.detailsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              {transactions.map((tx, idx) => (
                <View 
                  key={tx.id} 
                  style={[
                    styles.txRow, 
                    idx !== transactions.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }
                  ]}
                >
                  <View style={styles.txRowLeft}>
                    <View style={[styles.txIconBg, { backgroundColor: colors.backgroundElement }]}>
                      <Ionicons name="receipt-outline" size={18} color={colors.textSecondary} />
                    </View>
                    <View>
                      <Text style={[styles.txDate, { color: colors.text }]}>{tx.date}</Text>
                      <Text style={[styles.txMethod, { color: colors.textSecondary }]}>{tx.method}</Text>
                    </View>
                  </View>
                  <View style={styles.txRowRight}>
                    <Text style={[styles.txAmount, { color: colors.text }]}>{tx.amount}</Text>
                    <Text style={[styles.txStatus, { color: colors.success }]}>{tx.status}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

      </ScrollView>

      {/* Sleek Bottom Navigation Tab Bar (Simulated) */}
      <View style={[styles.bottomTabBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <TouchableOpacity style={styles.tabItem} activeOpacity={0.7} onPress={() => onNavigate('home')}>
          <Ionicons name="map-outline" size={22} color={colors.tabInactive} />
          <Text style={[styles.tabLabel, { color: colors.tabInactive }]}>Live Track</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} activeOpacity={0.7}>
          <Ionicons name="card" size={22} color={colors.tabActive} />
          <Text style={[styles.tabLabel, { color: colors.tabActive, fontWeight: '700' }]}>Subscription</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} activeOpacity={0.7} onPress={() => onNavigate('profile')}>
          <Ionicons name="person-outline" size={22} color={colors.tabInactive} />
          <Text style={[styles.tabLabel, { color: colors.tabInactive }]}>My Profile</Text>
        </TouchableOpacity>
      </View>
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
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  planCard: {
    borderRadius: 16,
    borderWidth: 2,
    padding: 20,
    marginTop: 16,
    marginBottom: 16,
  },
  planHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  planHeader: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  statusBadge: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  planTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  planCost: {
    fontSize: 32,
    fontWeight: '900',
  },
  planCostSub: {
    fontSize: 14,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    marginVertical: 14,
  },
  planValidity: {
    fontSize: 12,
    fontWeight: '600',
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 14,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  benefitText: {
    fontSize: 13,
    fontWeight: '600',
  },
  upiBtn: {
    flexDirection: 'row',
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  upiBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
  },
  upiAppHeading: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
    textAlign: 'center',
  },
  upiAppSub: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  upiAppList: {
    gap: 8,
    marginBottom: 16,
  },
  upiAppRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  upiAppName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
  },
  upiBackBtn: {
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  upiBackBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  paymentCenter: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  paymentProcessingText: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 18,
    textAlign: 'center',
  },
  paymentSecuringText: {
    fontSize: 11,
    marginTop: 6,
  },
  paymentSuccessText: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
  paymentSuccessSub: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 6,
    marginBottom: 20,
  },
  successCloseBtn: {
    height: 46,
    width: 120,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successCloseBtnText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '700',
  },
  historySection: {
    marginTop: 8,
    marginBottom: 16,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  detailsCard: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
  },
  txRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  txRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  txIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  txDate: {
    fontSize: 13,
    fontWeight: '700',
  },
  txMethod: {
    fontSize: 10,
    marginTop: 2,
  },
  txRowRight: {
    alignItems: 'flex-end',
  },
  txAmount: {
    fontSize: 14,
    fontWeight: '800',
  },
  txStatus: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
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
});
