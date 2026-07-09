import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import SimulatedMap from '../components/SimulatedMap';
import SchuberLogo from '../components/SchuberLogo';
import { Ionicons } from '@expo/vector-icons';

interface HomeScreenProps {
  onNavigate: (screen: 'profile') => void;
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  const {
    parentName,
    childName,
    childClass,
    vehicleNumber,
    driverName,
    driverPhone,
    driverRating,
    driverTrustScore,
    driverExperience,
    tripStatus,
    sosTriggered,
    triggerSOS,
    alerts,
    colors,
    currentTheme,
  } = useApp();

  const insets = useSafeAreaInsets();

  // Modals Visibility
  const [historyVisible, setHistoryVisible] = useState(false);
  const [alertsVisible, setAlertsVisible] = useState(false);

  const isTabBarVisible = !historyVisible && !alertsVisible;

  // SOS Countdown Abort State
  const [sosCountdown, setSosCountdown] = useState<number | null>(null);

  // SOS Countdown Timer Effect
  useEffect(() => {
    if (sosCountdown === null) return;

    if (sosCountdown === 0) {
      triggerSOS(true);
      setSosCountdown(null);
      return;
    }

    const timer = setTimeout(() => {
      setSosCountdown(sosCountdown - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [sosCountdown]);

  const handleSOSPress = () => {
    if (sosTriggered) {
      triggerSOS(false);
      Alert.alert('SOS Cleared', 'Emergency signal cancelled.');
    } else {
      setSosCountdown(3);
    }
  };

  const handleCallDriver = () => {
    Alert.alert(
      'Simulate Phone Call',
      `Calling Rajesh Kumar (${driverPhone})...`,
      [{ text: 'End Call', style: 'cancel' }]
    );
  };

  const isDark = currentTheme === 'dark';

  const historyTrips = [
    { id: '1', date: 'Yesterday (July 7)', time: '08:32 AM', driver: 'Rajesh Kumar', status: 'Arrived', rating: '5.0' },
    { id: '2', date: 'July 6, 2026', time: '08:34 AM', driver: 'Rajesh Kumar', status: 'Arrived', rating: '5.0' },
    { id: '3', date: 'July 3, 2026', time: '08:38 AM', driver: 'Rajesh Kumar', status: 'Arrived', rating: '4.8' },
    { id: '4', date: 'July 2, 2026', time: '08:31 AM', driver: 'Rajesh Kumar', status: 'Arrived', rating: '5.0' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Brand Header (Aligned to Safe Area) */}
      <View style={[styles.topHeader, { paddingTop: insets.top, borderBottomColor: colors.border, backgroundColor: colors.card }]}>
        <View style={styles.topHeaderContent}>
          <SchuberLogo size="small" showTagline={false} />
          <TouchableOpacity 
            style={[styles.notificationBadge, { backgroundColor: colors.backgroundElement }]} 
            onPress={() => setAlertsVisible(true)}
          >
            <Ionicons name="notifications-outline" size={22} color={colors.text} />
            {alerts.length > 0 && (
              <View style={[styles.badgeDot, { backgroundColor: colors.danger }]}>
                <Text style={styles.badgeText}>{alerts.length}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Welcome Section */}
        <View style={styles.welcomeBanner}>
          <Text style={[styles.welcomeText, { color: colors.textSecondary }]}>Welcome Back,</Text>
          <Text style={[styles.parentName, { color: colors.text }]}>{parentName} 👋</Text>
          <View style={[styles.childBadge, { backgroundColor: colors.backgroundElement }]}>
            <Ionicons name="people-outline" size={14} color={colors.textSecondary} style={{ marginRight: 6 }} />
            <Text style={[styles.childBadgeText, { color: colors.textSecondary }]}>
              Tracking {childName} ({childClass})
            </Text>
          </View>
        </View>

        {/* SOS ACTIVE BANNER */}
        {sosTriggered && (
          <View style={[styles.sosAlertBanner, { backgroundColor: colors.danger }]}>
            <Ionicons name="alert-circle" size={24} color="#FFFFFF" style={{ marginRight: 10 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.sosAlertTitle}>SOS EMERGENCY BROADCAST ACTIVE</Text>
              <Text style={styles.sosAlertDesc}>Emergency services & backup drivers notified.</Text>
            </View>
            <TouchableOpacity style={styles.sosAlertCancelBtn} onPress={() => triggerSOS(false)}>
              <Text style={[styles.sosAlertCancelText, { color: colors.danger }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* The Live Interactive Simulated Map */}
        <SimulatedMap />

        {/* Driver Vetting / Trust Score Card */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.cardHeader, { borderBottomColor: colors.border }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Vetted Driver & Vehicle</Text>
            <View style={styles.trustScoreContainer}>
              <Text style={[styles.trustScoreLabel, { color: colors.success }]}>Trust Score™</Text>
              <Text style={[styles.trustScoreValue, { color: colors.text }]}>{driverTrustScore}</Text>
            </View>
          </View>

          <View style={styles.driverInfoRow}>
            {/* Driver Profile Circle */}
            <View style={[styles.driverAvatarContainer, { backgroundColor: colors.primary }]}>
              <Text style={styles.avatarLetter}>RK</Text>
              <View style={[styles.verifiedIcon, { backgroundColor: colors.card }]}>
                <Ionicons name="checkmark-circle" size={14} color={colors.success} />
              </View>
            </View>

            {/* Details */}
            <View style={styles.driverTextContainer}>
              <Text style={[styles.driverName, { color: colors.text }]}>{driverName}</Text>
              <Text style={[styles.driverMeta, { color: colors.textSecondary }]}>
                Private Van ({vehicleNumber}) • {driverExperience}
              </Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={14} color={colors.primary} />
                <Text style={[styles.ratingText, { color: colors.text }]}>
                  {driverRating} <Text style={{ color: colors.textSecondary }}>(142 trips)</Text>
                </Text>
              </View>
            </View>

            {/* Quick Call Button */}
            <TouchableOpacity style={[styles.callButton, { backgroundColor: colors.primary }]} onPress={handleCallDriver}>
              <Ionicons name="call" size={20} color="#000000" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick actions grid */}
        <View style={styles.actionsContainer}>
          <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>Quick Safety Actions</Text>
          <View style={styles.actionButtonsRow}>
            
            {/* SOS Button */}
            <TouchableOpacity
              style={[styles.actionButtonCard, styles.sosButton, { backgroundColor: colors.danger, borderColor: colors.danger }, sosTriggered && styles.sosActiveButton]}
              activeOpacity={0.8}
              onPress={handleSOSPress}
            >
              <View style={[styles.actionIconBg, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                <Ionicons name="warning" size={22} color="#FFF" />
              </View>
              <Text style={[styles.actionTitle, { color: '#FFF' }]}>
                {sosTriggered ? 'SOS Active' : 'One-Tap SOS'}
              </Text>
              <Text style={[styles.actionDesc, { color: 'rgba(255, 255, 255, 0.8)' }]}>
                {sosTriggered ? 'Tap to Clear' : 'Emergency trigger'}
              </Text>
            </TouchableOpacity>

            {/* Trip History */}
            <TouchableOpacity
              style={[styles.actionButtonCard, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}
              activeOpacity={0.8}
              onPress={() => setHistoryVisible(true)}
            >
              <View style={[styles.actionIconBg, { backgroundColor: isDark ? '#3C2F0F' : '#FFF9C4' }]}>
                <Ionicons name="time-outline" size={22} color={colors.primary} />
              </View>
              <Text style={[styles.actionTitle, { color: colors.text }]}>Trip History</Text>
              <Text style={[styles.actionDesc, { color: colors.textSecondary }]}>View past arrivals</Text>
            </TouchableOpacity>

            {/* Smart Alerts */}
            <TouchableOpacity
              style={[styles.actionButtonCard, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}
              activeOpacity={0.8}
              onPress={() => setAlertsVisible(true)}
            >
              <View style={[styles.actionIconBg, { backgroundColor: colors.successBg }]}>
                <Ionicons name="notifications-circle-outline" size={22} color={colors.success} />
              </View>
              <Text style={[styles.actionTitle, { color: colors.text }]}>Smart Alerts</Text>
              <Text style={[styles.actionDesc, { color: colors.textSecondary }]}>{alerts.length} alerts</Text>
            </TouchableOpacity>

          </View>
        </View>

      </ScrollView>

      {/* SOS Abort Timer Overlay Modal */}
      {sosCountdown !== null && (
        <Modal transparent visible={sosCountdown !== null}>
          <View style={styles.sosCountdownOverlay}>
            <View style={[styles.sosCountdownCard, { backgroundColor: colors.card }]}>
              <Ionicons name="warning" size={48} color={colors.danger} style={{ marginBottom: 12 }} />
              <Text style={[styles.sosCountdownHeading, { color: colors.danger }]}>INITIATING SOS CALL</Text>
              <Text style={[styles.sosCountdownSub, { color: colors.textSecondary }]}>
                Broadcasting emergency coordinates to drivers and dispatchers in:
              </Text>
              
              <View style={[styles.timerCircle, { borderColor: colors.danger }]}>
                <Text style={[styles.timerText, { color: colors.danger }]}>{sosCountdown}</Text>
              </View>

              <TouchableOpacity style={styles.cancelSosBtn} onPress={() => setSosCountdown(null)}>
                <Text style={styles.cancelSosBtnText}>TAP TO CANCEL</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}

      {/* Modal 1: Trip History */}
      {historyVisible && (
        <View style={[StyleSheet.absoluteFill, { zIndex: 1000 }]}>
          <View style={[styles.modalOverlay, { backgroundColor: isDark ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.4)' }]}>
            <View style={[styles.modalContent, { backgroundColor: colors.card, paddingBottom: insets.bottom || 20 }]}>
              <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
                <Text style={[styles.modalHeading, { color: colors.text }]}>Trip History</Text>
                <TouchableOpacity onPress={() => setHistoryVisible(false)}>
                  <Ionicons name="close" size={24} color={colors.text} />
                </TouchableOpacity>
              </View>

              <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
                {historyTrips.map((trip) => (
                  <View key={trip.id} style={[styles.historyRow, { borderBottomColor: colors.border }]}>
                    <View style={styles.historyRowLeft}>
                      <View style={[styles.historyIconBg, { backgroundColor: colors.successBg }]}>
                        <Ionicons name="checkmark-done" size={20} color={colors.success} />
                      </View>
                      <View>
                        <Text style={[styles.historyDate, { color: colors.text }]}>{trip.date}</Text>
                        <Text style={[styles.historyDriver, { color: colors.textSecondary }]}>Driver: {trip.driver}</Text>
                      </View>
                    </View>
                    <View style={styles.historyRowRight}>
                      <Text style={[styles.historyStatus, { color: colors.success }]}>{trip.status}</Text>
                      <Text style={[styles.historyTime, { color: colors.textSecondary }]}>{trip.time}</Text>
                    </View>
                  </View>
                ))}
              </ScrollView>
            </View>
          </View>
        </View>
      )}

      {/* Modal 2: Alerts Log */}
      {alertsVisible && (
        <View style={[StyleSheet.absoluteFill, { zIndex: 1000 }]}>
          <View style={[styles.modalOverlay, { backgroundColor: isDark ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.4)' }]}>
            <View style={[styles.modalContent, { backgroundColor: colors.card, paddingBottom: insets.bottom || 20 }]}>
              <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
                <Text style={[styles.modalHeading, { color: colors.text }]}>Smart Safety Notifications</Text>
                <TouchableOpacity onPress={() => setAlertsVisible(false)}>
                  <Ionicons name="close" size={24} color={colors.text} />
                </TouchableOpacity>
              </View>

              <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
                {alerts.length === 0 ? (
                  <View style={styles.emptyAlertsContainer}>
                    <Ionicons name="notifications-off-outline" size={48} color={colors.border} />
                    <Text style={[styles.emptyAlertsText, { color: colors.textSecondary }]}>No alerts generated for this trip yet.</Text>
                  </View>
                ) : (
                  alerts.map((item) => {
                    let alertColor = colors.text;
                    let alertBg = colors.backgroundElement;
                    let alertIcon = 'information-circle-outline';

                    if (item.type === 'success') {
                      alertColor = colors.success;
                      alertBg = colors.successBg;
                      alertIcon = 'checkmark-circle-outline';
                    } else if (item.type === 'warning') {
                      alertColor = colors.warning;
                      alertBg = isDark ? '#3C2F0F' : colors.badgeBg;
                      alertIcon = 'time-outline';
                    } else if (item.type === 'danger') {
                      alertColor = colors.danger;
                      alertBg = colors.dangerBg;
                      alertIcon = 'alert-circle-outline';
                    }

                    return (
                      <View key={item.id} style={[styles.alertLogCard, { backgroundColor: alertBg, borderColor: alertColor }]}>
                        <View style={styles.alertLogHeader}>
                          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name={alertIcon as any} size={20} color={alertColor} style={{ marginRight: 8 }} />
                            <Text style={[styles.alertLogTitle, { color: alertColor }]}>{item.title}</Text>
                          </View>
                          <Text style={[styles.alertLogTime, { color: colors.textSecondary }]}>{item.time}</Text>
                        </View>
                        <Text style={[styles.alertLogMessage, { color: colors.text }]}>{item.message}</Text>
                      </View>
                    );
                  })
                )}
              </ScrollView>
            </View>
          </View>
        </View>
      )}

      {/* Sleek Bottom Navigation Tab Bar (Simulated) */}
      {isTabBarVisible && (
        <View style={[styles.bottomTabBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <TouchableOpacity style={styles.tabItem} activeOpacity={0.7}>
            <Ionicons name="map" size={22} color={colors.tabActive} />
            <Text style={[styles.tabLabel, { color: colors.tabActive, fontWeight: '700' }]}>Live Track</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabItem} activeOpacity={0.7} onPress={() => onNavigate('profile')}>
            <Ionicons name="person-outline" size={22} color={colors.tabInactive} />
            <Text style={[styles.tabLabel, { color: colors.tabInactive }]}>My Profile</Text>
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
    paddingBottom: 12,
  },
  notificationBadge: {
    position: 'relative',
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 90,
  },
  welcomeBanner: {
    marginVertical: 16,
  },
  welcomeText: {
    fontSize: 14,
    fontWeight: '500',
  },
  parentName: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginTop: 2,
  },
  childBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
  },
  childBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  sosAlertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  sosAlertTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  sosAlertDesc: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 11,
    marginTop: 2,
  },
  sosAlertCancelBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  sosAlertCancelText: {
    fontSize: 11,
    fontWeight: '700',
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingBottom: 12,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  trustScoreContainer: {
    alignItems: 'flex-end',
  },
  trustScoreLabel: {
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  trustScoreValue: {
    fontSize: 14,
    fontWeight: '900',
  },
  driverInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverAvatarContainer: {
    position: 'relative',
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarLetter: {
    fontSize: 16,
    fontWeight: '800',
    color: '#000',
  },
  verifiedIcon: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    borderRadius: 8,
  },
  driverTextContainer: {
    flex: 1,
  },
  driverName: {
    fontSize: 15,
    fontWeight: '700',
  },
  driverMeta: {
    fontSize: 11,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsContainer: {
    marginBottom: 10,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 12,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButtonCard: {
    flex: 1,
    borderRadius: 14,
    padding: 12,
    alignItems: 'flex-start',
    borderWidth: 1,
  },
  sosButton: {
    borderWidth: 1,
  },
  sosActiveButton: {
    backgroundColor: '#8E8E93',
    borderColor: '#8E8E93',
  },
  actionIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  actionTitle: {
    fontSize: 12,
    fontWeight: '800',
  },
  actionDesc: {
    fontSize: 9,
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
  sosCountdownOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  sosCountdownCard: {
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
  },
  sosCountdownHeading: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 8,
  },
  sosCountdownSub: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 20,
  },
  timerCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  timerText: {
    fontSize: 36,
    fontWeight: '900',
  },
  cancelSosBtn: {
    backgroundColor: '#000000',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    width: '100%',
    alignItems: 'center',
  },
  cancelSosBtnText: {
    color: '#FFC72C',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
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
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  historyRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  historyDate: {
    fontSize: 14,
    fontWeight: '700',
  },
  historyDriver: {
    fontSize: 11,
    marginTop: 2,
  },
  historyRowRight: {
    alignItems: 'flex-end',
  },
  historyStatus: {
    fontSize: 12,
    fontWeight: '700',
  },
  historyTime: {
    fontSize: 11,
    marginTop: 2,
  },
  emptyAlertsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyAlertsText: {
    fontSize: 14,
    marginTop: 10,
  },
  alertLogCard: {
    borderRadius: 12,
    borderLeftWidth: 4,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  alertLogHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  alertLogTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  alertLogTime: {
    fontSize: 10,
  },
  alertLogMessage: {
    fontSize: 12,
    lineHeight: 16,
  },
});
