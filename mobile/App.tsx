import React, { useRef, useState, useEffect } from 'react';
import { StyleSheet, Platform, Alert, BackHandler, ActivityIndicator, View, Text, TouchableOpacity } from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const BentoWebView = () => {
  const webViewRef = useRef<WebView>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Requirement: Injected JavaScript to pass simulated "Safe Area" (40px)
  const injectedJavaScript = `
    (function() {
      document.documentElement.style.setProperty('--bento-safe-top', '40px');
    })();
    true;
  `;

  // Use 10.0.2.2 for Android emulator to access localhost, otherwise localhost
  const uri = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

  // Requirement: Android Hardware Back Button Handling
  useEffect(() => {
    const onBackPress = () => {
      if (canGoBack && webViewRef.current) {
        webViewRef.current.goBack();
        return true; // Consumes the event
      }
      return false; // Exits the app
    };

    let subscription: any;
    if (Platform.OS === 'android') {
      subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    }

    return () => {
      if (Platform.OS === 'android' && subscription) {
        subscription.remove();
      }
    };
  }, [canGoBack]);

  // Requirement: Bi-directional Communication
  const handleMessage = (event: any) => {
    const message = event.nativeEvent.data;
    console.log('Message from Web:', message);

    if (message === 'SYNC_REQUEST') {
      // Trigger Native Alert
      Alert.alert(
        "Sync with Device",
        "Allow BentoVeda to access your device info?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Confirm",
            onPress: () => {
              // Send dummy JSON object back to web side
              const data = JSON.stringify({ deviceId: 'BENTO-99', status: 'Synced' });
              const script = `window.postMessage(${data}, '*'); true;`;
              webViewRef.current?.injectJavaScript(script);
            }
          }
        ]
      );
    }
  };

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    webViewRef.current?.reload();
  };

  // Requirement: Custom Native Error Screen (Offline handling)
  if (hasError) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Connection Failed</Text>
        <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{ uri }}
        style={styles.webview}
        // Requirement: Append BentoShell/1.0 to user agent
        userAgent="Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36 BentoShell/1.0"
        injectedJavaScript={injectedJavaScript}
        onMessage={handleMessage}
        onNavigationStateChange={(navState) => setCanGoBack(navState.canGoBack)}
        // Requirement: Custom native loading spinner toggled by onLoadStart/onLoadEnd
        onLoadStart={() => setIsLoading(true)}
        onLoadEnd={() => setIsLoading(false)}
        onError={() => {
          setHasError(true);
          setIsLoading(false);
        }}
        // Requirement: No Flash (BackgroundColor + startInLoadingState)
        startInLoadingState={true}
        backgroundColor="#0f172a"
      />

      {isLoading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#38bdf8" />
        </View>
      )}
    </View>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <BentoWebView />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  webview: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a', // Match theme to prevent flash
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a',
    padding: 20,
  },
  errorText: {
    color: '#f8fafc',
    fontSize: 18,
    marginBottom: 20,
    fontWeight: '600',
  },
  retryButton: {
    backgroundColor: '#38bdf8',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  retryButtonText: {
    color: '#0f172a',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
