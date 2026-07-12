# 🚌 SCHUBER — Parent Portal Mobile App

**SCHUBER** is a premium, user-friendly React Native mobile application (running on both Android & iOS) that empowers parents to track their children who travel in private school vans and buses. Drawing visual and structural inspiration from industry-leading UX models like Uber and Ola, SCHUBER builds trust and transparency through safety scorecards, simulated real-time GPS tracking, quick SOS crisis tools, and cashless subscriptions.

---

## 🌓 Light & Dark Modes
The application supports seamless transitions between **Light Theme** and **Dark Theme**. By default, it automatically adapts to the phone's system preferences, but parents can also set their choice manually in the **App Theme** row under Profile Settings. 

---

## ✨ Core Features

*   **📍 Simulated Live Route Map**: A high-fidelity vector SVG map displaying the curved route path between "Home" and "School". It animates the school bus along a cubic Bezier curve, reflecting live location coordinates, path completion, and dynamic ETA updates.
*   **🔒 Session Persistence**: Leveraging `@react-native-async-storage/async-storage`, parents remain logged in when closing and reopening the app, matching native app behaviors.
*   **🚨 One-Tap SOS with Abort Timer**: In an emergency, tapping the SOS button launches a 3-second abort timer overlay. If not cancelled, it broadcasts coordinates, marks the live route path red, and logs active alerts.
*   **📲 Native System Push Notifications**: Fully integrated with `expo-notifications` for a true mobile experience. The app automatically requests permission from the parent's phone on startup and pushes immediate system banners (with sound alerts) to your device's notification tray whenever a tracking event triggers (e.g., child boarding, van arriving, school arrival, or SOS alerts).
    *   *Note: On Expo Go, the app automatically suppresses the remote push warning overlay, enabling local notification scheduling to function seamlessly. Native notification banners will pop up directly on your phone's screen when testing via Expo Go!*
*   **🛡️ Vetted Driver Trust Score™**: Parents can review verified scorecards (e.g. `9.8/10`), review historical ratings, and place immediate calls to the van driver.
*   **🔔 Smart Safety Notifications**: Instant feeds logboarding logs, proximity warnings, and arrival timestamps.
*   **💳 Cashless UPI Subscriptions**: Includes a mock renewal payment drawer prompting parents to choose between installed applications (Google Pay, PhonePe, Paytm) and play out dynamic auto-debit success animations.
*   **🔙 Smart Android Back Interception**: Leverages the `BackHandler` API to let parents click the phone's physical back button to navigate backwards (e.g., Profile ➔ Home, Login/Signup ➔ Welcome) instead of accidentally closing the app.
*   **📐 Safe Notch padding**: Integrates `SafeAreaProvider` and `useSafeAreaInsets` to adjust top insets, preventing headers, back arrows, and logout controls from overlapping with phone status bars.

---

## 📂 Project Structure

```
Schuber_ReactNative_Parent/
├── assets/                     # Default static logo and icon image assets
├── src/
│   ├── app/
│   │   ├── _layout.tsx         # Root layout configuring SafeAreas, AppProvider, & hiding Native Splash
│   │   └── index.tsx           # Primary screen router managing authentication state branches
│   ├── context/
│   │   └── AppContext.tsx      # Global state context, async-storage session, & active tracking simulation
│   ├── components/
│   │   ├── SchuberLogo.tsx     # Vector SVG brand logo scaling and coloring dynamically
│   │   └── SimulatedMap.tsx    # Live SVG tracking map drawing gridlines, curves, and animating coordinates
│   └── screens/
│       ├── WelcomeScreen.tsx   # Get Started landing view showing safety pillars
│       ├── LoginScreen.tsx     # Secure credentials input with session checks
│       ├── SignupScreen.tsx    # Registration forms for parent contact details and student profiles
│       ├── HomeScreen.tsx      # Main dashboard with live map tracking, driver info, and safety shortcuts
│       └── ProfileScreen.tsx   # Personal settings, student pickup/drop address, and UPI cashless simulators
├── package.json                # Project configurations & dependency versions (Downgraded to Expo SDK 54)
└── app.json                    # Native app properties (SCHUBER configuration details)
```

---

## 🚀 Getting Started

### 📦 Expo SDK Version Compatibility
This project is built using **Expo SDK 54** (specifically `expo` version `~54.0.35`). To ensure compatibility and prevent runtime crashes, you must run the project with the correct versions:

1. **Install Compatible Dependencies**: 
   When setting up the project, install the exact dependency versions specified in `package.json` by running:
   ```bash
   npm install --legacy-peer-deps
   ```
2. **Fix/Align Expo Package Versions**:
   If you add new libraries or run into version mismatches, use Expo's dependency matching tool to automatically install compatible versions for SDK 54:
   ```bash
   npx expo install --fix
   ```
3. **Run via local Expo CLI**:
   Always run commands using `npx expo` (or the package scripts like `npm run start`) rather than global expo installations to ensure the local SDK 54 is used:
   ```bash
   npx expo start
   ```
4. **Expo Go App (Mobile)**:
   Ensure the **Expo Go** application installed on your Android or iOS device supports SDK 54. If your Expo Go app has updated past SDK 54 support, you may need to use a compatible version of Expo Go.

### 📋 Prerequisites
Ensure you have **Node.js** and **npm** installed on your computer.

### 📥 1. Install Dependencies
Clone the repository, enter the directory, and download dependencies resolving peer warnings:
```bash
npm install --legacy-peer-deps
```

### 💻 2. Start the Local Server
Launch the Metro bundler to run the project locally:
```bash
npm run start
```
*   Press **`w`** in the terminal to preview the app instantly on your computer's web browser.
*   The browser will display a responsive mobile viewport (previewing both light and dark themes cleanly).

### 📲 3. Run on a Phone (iOS / Android)
1. Download the free **Expo Go** app from the Google Play Store (Android) or App Store (iPhone).
2. Connect your phone and computer to the **same Wi-Fi network**.
3. Scan the QR code generated in your terminal:
    *   **Android**: Scan using the QR scanner inside the Expo Go app.
    *   **iPhone**: Scan using your native iOS Camera app.

---

## 🌐 Troubleshooting Tunnels
If your phone is on cellular data (4G/5G) or a different Wi-Fi, or if your local router blockages prevent your phone from reaching your computer, run the server with a secure public tunnel proxy:
```bash
npx expo start --tunnel
```
*   Metro will automatically launch an `@expo/ngrok` tunnel and output a public QR code. Scan this, and the app will load directly on your phone regardless of network setups.
