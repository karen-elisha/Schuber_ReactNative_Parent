// Polyfill navigator.onLine for Firebase Web JS SDK compatibility in React Native/Hermes
if (typeof global !== 'undefined') {
  if (!global.navigator) {
    // @ts-ignore
    global.navigator = {
      userAgent: 'react-native',
      onLine: true,
    };
  } else {
    try {
      // @ts-ignore
      Object.defineProperty(global.navigator, 'onLine', {
        value: true,
        writable: true,
        configurable: true
      });
    } catch (e) {
      console.warn('Failed to define navigator.onLine via defineProperty, rewriting navigator object:', e);
      // Fallback: copy existing navigator keys and redefine with onLine: true
      const newNavigator = { ...global.navigator, onLine: true };
      // @ts-ignore
      global.navigator = newNavigator;
    }
  }
}
