import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Rect, Circle, G } from 'react-native-svg';
import { useApp } from '../context/AppContext';

interface SchuberLogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
  showTagline?: boolean;
}

export default function SchuberLogo({
  size = 'medium',
  showText = true,
  showTagline = true,
}: SchuberLogoProps) {
  const { colors } = useApp();

  let busWidth = 100;
  let busHeight = 100;
  let scale = 1;

  if (size === 'small') {
    scale = 0.55;
    busWidth = 55;
    busHeight = 55;
  } else if (size === 'large') {
    scale = 1.6;
    busWidth = 160;
    busHeight = 160;
  }

  // Brand Colors
  const yellowColor = '#FFC72C'; // Brand Yellow
  const darkColor = '#1A1A1A'; // Charcoal / Black
  const greenColor = '#34C759'; // Safety Green

  return (
    <View style={styles.container}>
      {/* Svg Bus & Wifi Logo */}
      <Svg
        width={busWidth}
        height={busHeight}
        viewBox="0 0 100 100"
        fill="none"
      >
        {/* WiFi Signal Waves (Green) */}
        <G transform="translate(0, 0)">
          {/* Signal 1 (Outer) */}
          <Path
            d="M30,12 C42,2 58,2 70,12"
            stroke={greenColor}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Signal 2 (Middle) */}
          <Path
            d="M37,19 C45,11 55,11 63,19"
            stroke={greenColor}
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Signal 3 (Inner Dot/Arc) */}
          <Path
            d="M44,26 C47,23 53,23 56,26"
            stroke={greenColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </G>

        {/* School Bus Body (Yellow) */}
        <G transform="translate(0, 5)">
          {/* Side mirrors */}
          <Rect x="15" y="47" width="4" height="10" rx="2" fill={darkColor} />
          <Rect x="81" y="47" width="4" height="10" rx="2" fill={darkColor} />

          {/* Roof contour */}
          <Path
            d="M27,38 L73,38 C79,38 81,42 81,46 L81,72 C81,76 78,79 73,79 L27,79 C22,79 19,76 19,72 L19,46 C19,42 22,38 27,38 Z"
            fill={yellowColor}
            stroke={darkColor}
            strokeWidth="2.5"
          />

          {/* Bus Tires */}
          <Rect x="25" y="78" width="10" height="6" rx="2" fill={darkColor} />
          <Rect x="65" y="78" width="10" height="6" rx="2" fill={darkColor} />

          {/* Windshield */}
          <Path
            d="M23,43 L77,43 L75,58 L25,58 Z"
            fill="#E3F2FD"
            stroke={darkColor}
            strokeWidth="2"
          />

          {/* Driver/Kids Silhouettes in Windshield */}
          {/* Boy Silhouette */}
          <Circle cx="37" cy="52" r="5" fill="#C51162" opacity="0.8" />
          <Path d="M31,58 C31,55 33,54 37,54 C41,54 43,55 43,58 Z" fill="#C51162" opacity="0.8" />
          {/* Girl Silhouette */}
          <Circle cx="63" cy="52" r="5" fill="#1565C0" opacity="0.8" />
          <Path d="M57,58 C57,55 59,54 63,54 C67,54 69,55 69,58 Z" fill="#1565C0" opacity="0.8" />

          {/* Windshield Center Divider */}
          <Line x1="50" y1="43" x2="50" y2="58" stroke={darkColor} strokeWidth="2" />

          {/* Red warning lights top left/right */}
          <Circle cx="25" cy="41" r="2" fill="#E53935" />
          <Circle cx="26" cy="41" r="1.2" fill="#FFEB3B" />
          <Circle cx="75" cy="41" r="2" fill="#E53935" />
          <Circle cx="74" cy="41" r="1.2" fill="#FFEB3B" />

          {/* Front Grille */}
          <Rect x="35" y="64" width="30" height="10" rx="3" fill={darkColor} />
          <Rect x="38" y="66" width="4" height="6" rx="1" fill="#757575" />
          <Rect x="44" y="66" width="4" height="6" rx="1" fill="#757575" />
          <Rect x="50" y="66" width="4" height="6" rx="1" fill="#757575" />
          <Rect x="56" y="66" width="4" height="6" rx="1" fill="#757575" />
          <Rect x="62" y="66" width="4" height="6" rx="1" fill="#757575" />

          {/* Headlights */}
          <Circle cx="27" cy="69" r="4.5" fill="#FFFDE7" stroke={darkColor} strokeWidth="1.5" />
          <Circle cx="27" cy="69" r="2.5" fill="#FFF59D" />
          <Circle cx="73" cy="69" r="4.5" fill="#FFFDE7" stroke={darkColor} strokeWidth="1.5" />
          <Circle cx="73" cy="69" r="2.5" fill="#FFF59D" />
          
          {/* Front bumper */}
          <Path
            d="M17,74 L83,74 C86,74 86,77 83,77 L17,77 C14,77 14,74 17,74 Z"
            fill={darkColor}
          />
        </G>
      </Svg>

      {/* Brand Text ScHUBer */}
      {showText && (
        <View style={styles.textRow}>
          <Text style={[
            styles.brandText, 
            { color: colors.text },
            size === 'large' && styles.textLarge, 
            size === 'small' && styles.textSmall
          ]}>
            Sc
          </Text>
          <View style={[
            styles.hubCapsule, 
            { borderColor: colors.text },
            size === 'large' && styles.capsuleLarge, 
            size === 'small' && styles.capsuleSmall
          ]}>
            <Text style={[
              styles.hubText, 
              size === 'large' && styles.hubLarge, 
              size === 'small' && styles.hubSmall
            ]}>
              HUB
            </Text>
          </View>
          <Text style={[
            styles.brandText, 
            { color: colors.text },
            size === 'large' && styles.textLarge, 
            size === 'small' && styles.textSmall
          ]}>
            er
          </Text>
        </View>
      )}

      {/* Tagline */}
      {showText && showTagline && (
        <Text style={[
          styles.tagline, 
          { color: colors.textSecondary },
          size === 'large' && styles.taglineLarge, 
          size === 'small' && styles.taglineSmall
        ]}>
          safety first, always
        </Text>
      )}
    </View>
  );
}

// React Native SVG Helper: Line
function Line({ x1, y1, x2, y2, stroke, strokeWidth }: any) {
  return <Path d={`M${x1},${y1} L${x2},${y2}`} stroke={stroke} strokeWidth={strokeWidth} />;
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  textRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  brandText: {
    fontSize: 32,
    fontFamily: 'System',
    fontWeight: '300',
  },
  textLarge: {
    fontSize: 48,
  },
  textSmall: {
    fontSize: 22,
  },
  hubCapsule: {
    backgroundColor: '#FFC72C',
    borderWidth: 2,
    borderRadius: 14,
    paddingHorizontal: 8,
    paddingVertical: 1,
    marginHorizontal: 2,
  },
  capsuleLarge: {
    borderRadius: 20,
    borderWidth: 3,
    paddingHorizontal: 12,
    paddingVertical: 2,
    marginHorizontal: 4,
  },
  capsuleSmall: {
    borderRadius: 8,
    borderWidth: 1.5,
    paddingHorizontal: 5,
    paddingVertical: 0.5,
    marginHorizontal: 1,
  },
  hubText: {
    fontSize: 24,
    fontFamily: 'System',
    fontWeight: '900',
    color: '#000000',
    letterSpacing: 0.5,
  },
  hubLarge: {
    fontSize: 36,
  },
  hubSmall: {
    fontSize: 16,
  },
  tagline: {
    fontSize: 14,
    fontStyle: 'italic',
    marginTop: 4,
    fontFamily: 'System',
    fontWeight: '400',
  },
  taglineLarge: {
    fontSize: 18,
    marginTop: 6,
  },
  taglineSmall: {
    fontSize: 10,
    marginTop: 2,
  },
});
