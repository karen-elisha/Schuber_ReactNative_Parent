import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Path, Circle, Rect, G, Text as SvgText, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useApp, TripStatus } from '@/context/AppContext';
import { Ionicons } from '@expo/vector-icons';

export default function SimulatedMap() {
  const {
    routeProgress,
    tripStatus,
    setTripStatus,
    resetTripSimulation,
    childName,
    driverName,
    vehicleNumber,
    etaMinutes,
    sosTriggered,
    colors,
    currentTheme,
  } = useApp();

  const [mapWidth, setMapWidth] = useState(350);
  const mapHeight = 240;

  // Bezier curve points for the route
  const p0 = { x: 40, y: 180 };
  const p1 = { x: 100, y: 30 };
  const p2 = { x: 220, y: 210 };
  const p3 = { x: 310, y: 60 };

  const getBezierPoint = (t: number) => {
    const mt = 1 - t;
    const mt2 = mt * mt;
    const mt3 = mt2 * mt;
    const t2 = t * t;
    const t3 = t2 * t;

    const x = mt3 * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t3 * p3.x;
    const y = mt3 * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t3 * p3.y;

    return { x, y };
  };

  const t = routeProgress / 100;
  const busPos = getBezierPoint(t);

  const getStatusText = (status: TripStatus) => {
    switch (status) {
      case 'waiting':
        return 'Van Not Departed';
      case 'boarded':
        return 'Picked Up & Boarded';
      case 'in_transit':
        return 'In Transit';
      case 'arriving':
        return 'Arriving Soon';
      case 'arrived':
        return 'Safe at School';
      default:
        return 'Tracking';
    }
  };

  const getStatusColor = (status: TripStatus) => {
    if (sosTriggered) return colors.danger;
    switch (status) {
      case 'waiting':
        return colors.textSecondary;
      case 'boarded':
        return colors.success;
      case 'in_transit':
        return colors.primary;
      case 'arriving':
        return colors.warning;
      case 'arrived':
        return colors.success;
      default:
        return colors.primary;
    }
  };

  // Dynamic Map Theme colors
  const isDark = currentTheme === 'dark';
  const gridColor = isDark ? '#2C2C2E' : '#F1F1F1';
  const parkGradStart = isDark ? '#1B3022' : '#E8F5E9';
  const parkGradEnd = isDark ? '#0D1B11' : '#C8E6C9';
  const parkTextColor = isDark ? '#81C784' : '#4CAF50';
  const riverColorStart = isDark ? '#0D1E30' : '#E3F2FD';
  const riverColorEnd = isDark ? '#06111C' : '#90CAF9';
  const riverTextColor = isDark ? '#64B5F6' : '#1E88E5';
  const secondaryRoadColor = isDark ? '#1C1C1E' : '#E5E5EA';
  const routePathBg = isDark ? '#2C2C2E' : '#D1D1D6';
  const textLabelColor = isDark ? '#8E8E93' : '#8E8E93';

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {/* Map Header / Status Bar */}
      <View style={[styles.header, { backgroundColor: colors.cardHeaderBg, borderBottomColor: colors.border }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(tripStatus) }]} />
          <Text style={[styles.statusText, { color: colors.text }]}>{getStatusText(tripStatus)}</Text>
        </View>
        <Text style={[styles.etaText, { color: colors.background, backgroundColor: colors.text }]}>
          {tripStatus === 'arrived' ? 'Arrived' : `${etaMinutes} mins away`}
        </Text>
      </View>

      {/* SVG Canvas Map */}
      <View style={[styles.mapFrame, { backgroundColor: isDark ? '#08080A' : '#F7F7F9' }]}>
        <Svg width="100%" height={mapHeight} viewBox="0 0 350 240" style={styles.svgMap}>
          <Defs>
            {/* Gradients */}
            <LinearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor={riverColorStart} stopOpacity="0.8" />
              <Stop offset="100%" stopColor={riverColorEnd} stopOpacity="0.8" />
            </LinearGradient>
            <LinearGradient id="parkGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor={parkGradStart} />
              <Stop offset="100%" stopColor={parkGradEnd} />
            </LinearGradient>
            <LinearGradient id="schoolGrad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#FFC72C" />
              <Stop offset="100%" stopColor="#FFA000" />
            </LinearGradient>
          </Defs>

          {/* Grid background */}
          <Path d="M 0,40 L 350,40 M 0,80 L 350,80 M 0,120 L 350,120 M 0,160 L 350,160 M 0,200 L 350,200" stroke={gridColor} strokeWidth="1" />
          <Path d="M 50,0 L 50,240 M 100,0 L 100,240 M 150,0 L 150,240 M 200,0 L 200,240 M 250,0 L 250,240 M 300,0 L 300,240" stroke={gridColor} strokeWidth="1" />

          {/* Park Area */}
          <Rect x="160" y="20" width="70" height="50" rx="6" fill="url(#parkGrad)" />
          <SvgText x="195" y="48" fontSize="8" fill={parkTextColor} textAnchor="middle" fontWeight="bold" opacity="0.6">CENTRAL PARK</SvgText>

          {/* Water Body / River */}
          <Path
            d="M -10,130 Q 80,110 130,150 T 260,110 T 360,90"
            fill="none"
            stroke="url(#riverGrad)"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <SvgText x="80" y="128" fontSize="7" fill={riverTextColor} fontStyle="italic" opacity="0.5">Greenfield River</SvgText>

          {/* Secondary Roads */}
          <Path d="M 40,20 L 40,220" stroke={secondaryRoadColor} strokeWidth="4" strokeLinecap="round" />
          <Path d="M 10,60 L 340,60" stroke={secondaryRoadColor} strokeWidth="4" strokeLinecap="round" />
          <Path d="M 310,20 L 310,220" stroke={secondaryRoadColor} strokeWidth="4" strokeLinecap="round" />

          {/* The Winding Road Background Path */}
          <Path
            d={`M ${p0.x},${p0.y} C ${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`}
            fill="none"
            stroke={routePathBg}
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Completed active path */}
          {routeProgress > 0 && (
            <Path
              d={`M ${p0.x},${p0.y} C ${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`}
              fill="none"
              stroke={sosTriggered ? colors.danger : colors.success}
              strokeWidth="6"
              strokeDasharray={`${routeProgress * 3.3}, 1000`}
              strokeLinecap="round"
            />
          )}

          {/* Road labels */}
          <SvgText x="110" y="195" fontSize="8" fill={textLabelColor} transform="rotate(-15, 110, 195)">Maple Street</SvgText>
          <SvgText x="250" y="125" fontSize="8" fill={textLabelColor} transform="rotate(20, 250, 125)">Oakridge Ave</SvgText>

          {/* Home Marker */}
          <G transform={`translate(${p0.x}, ${p0.y})`}>
            <Circle cx="0" cy="0" r="14" fill={colors.card} stroke={colors.border} strokeWidth="1.5" />
            <Circle cx="0" cy="0" r="10" fill={isDark ? '#142E1B' : '#E8F5E9'} />
            <Circle cx="0" cy="0" r="4" fill={colors.success} />
            <SvgText x="0" y="24" fontSize="8" fill={colors.text} fontWeight="bold" textAnchor="middle">Home</SvgText>
          </G>

          {/* School Marker */}
          <G transform={`translate(${p3.x}, ${p3.y})`}>
            <Circle cx="0" cy="0" r="16" fill={colors.card} stroke={colors.text} strokeWidth="2" />
            <Circle cx="0" cy="0" r="12" fill="url(#schoolGrad)" />
            <Path d="M -5,4 L -5,-2 L 0,-6 L 5,-2 L 5,4 Z" fill="#FFFFFF" />
            <SvgText x="0" y="-20" fontSize="9" fill={colors.text} fontWeight="bold" textAnchor="middle">School</SvgText>
          </G>

          {/* Animated Bus Icon */}
          {tripStatus !== 'waiting' && (
            <G transform={`translate(${busPos.x}, ${busPos.y})`}>
              <Circle
                cx="0"
                cy="0"
                r={sosTriggered ? 20 : 15}
                fill={sosTriggered ? colors.danger : colors.success}
                opacity="0.25"
              />
              <Circle cx="0" cy="0" r="10" fill="#000000" />
              <Circle cx="0" cy="0" r="8.5" fill="#FFC72C" />
              <Rect x="-5" y="-4" width="10" height="8" rx="1.5" fill="#000000" />
              <Rect x="-4.5" y="-3.5" width="9" height="7" rx="1" fill="#FFC72C" />
              <Rect x="-3" y="-2" width="2" height="4" fill="#FFFFFF" />
              <Rect x="1" y="-2" width="2" height="4" fill="#FFFFFF" />
              <Circle cx="-3" cy="4" r="1.5" fill="#000000" />
              <Circle cx="3" cy="4" r="1.5" fill="#000000" />
            </G>
          )}
        </Svg>

        {/* Floating Indicator Badge */}
        {tripStatus !== 'waiting' && tripStatus !== 'arrived' && (
          <View style={[
            styles.floatingBadge, 
            { 
              left: Math.min(busPos.x, mapWidth - 100),
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.92)' : 'rgba(0, 0, 0, 0.85)',
              borderColor: colors.primary
            }
          ]}>
            <Text style={[styles.floatingBadgeText, { color: isDark ? '#000' : '#FFF' }]}>{vehicleNumber}</Text>
            <Text style={styles.floatingSpeedText}>35 km/h</Text>
          </View>
        )}
      </View>

      {/* Control Simulation Box for Showcase */}
      <View style={[styles.controlBox, { backgroundColor: colors.cardHeaderBg, borderTopColor: colors.border }]}>
        <Text style={[styles.demoTitle, { color: colors.textSecondary }]}>Simulated Live Tracking Controls:</Text>
        <View style={styles.controlButtons}>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: colors.backgroundElement }, tripStatus === 'boarded' && styles.btnActive]}
            onPress={() => setTripStatus('boarded')}
          >
            <Text style={[styles.btnText, { color: colors.textSecondary }, tripStatus === 'boarded' && { color: colors.background }]}>Boarded</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: colors.backgroundElement }, tripStatus === 'in_transit' && styles.btnActive]}
            onPress={() => setTripStatus('in_transit')}
          >
            <Text style={[styles.btnText, { color: colors.textSecondary }, tripStatus === 'in_transit' && { color: colors.background }]}>Transit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: colors.backgroundElement }, tripStatus === 'arrived' && styles.btnActive]}
            onPress={() => setTripStatus('arrived')}
          >
            <Text style={[styles.btnText, { color: colors.textSecondary }, tripStatus === 'arrived' && { color: colors.background }]}>Arrived</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btnReset, { backgroundColor: colors.primary }]} onPress={resetTripSimulation}>
            <Ionicons name="refresh-outline" size={14} color="#000" style={{ marginRight: 2 }} />
            <Text style={styles.resetBtnText}>Restart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  etaText: {
    fontSize: 14,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  mapFrame: {
    position: 'relative',
  },
  svgMap: {
    alignSelf: 'center',
  },
  floatingBadge: {
    position: 'absolute',
    top: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingBadgeText: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  floatingSpeedText: {
    color: '#E65100',
    fontSize: 8,
    fontWeight: '700',
  },
  controlBox: {
    padding: 12,
    borderTopWidth: 1,
  },
  demoTitle: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  controlButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btn: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 8,
    marginHorizontal: 2,
    alignItems: 'center',
  },
  btnActive: {
    backgroundColor: '#FFC72C', // Make active controls stand out
  },
  btnText: {
    fontSize: 11,
    fontWeight: '600',
  },
  btnReset: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 8,
    marginHorizontal: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#000000',
  },
});
