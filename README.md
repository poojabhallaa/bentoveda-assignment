# BentoVeda Project

This repository contains a full-stack application with a Next.js web app and a React Native mobile wrapper. The project demonstrates advanced techniques for hybrid web/native development, including bidirectional sync, safe area handling, and native UI integration.

## Project Structure

- **/web**: Next.js application (React)
- **/mobile**: React Native application

---

## Getting Started

### Web Application

The web app is a Next.js project that serves as the core UI for both desktop and mobile views.

1.  Navigate to the web directory:
    ```bash
    cd web
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
    The app will be available at `http://localhost:3000`.

### Mobile Application

The mobile app is a React Native project using `react-native-webview` to wrap the web application.

1.  Navigate to the mobile directory:
    ```bash
    cd mobile
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run on Android:
    ```bash
    npx react-native run-android
    ```
4.  Run on iOS:
    ```bash
    npx react-native run-ios
    ```

> **Note:** Ensure the web server is running on `localhost:3000` before starting the mobile app. For Android Emulators, the app automatically maps `localhost` to `10.0.2.2`.

---

## Technical Architecture

### Safe Area Logic (CSS Variable Injection)

To ensure the web app respects physical device notches and safe areas (like on iPhone X+), we dynamically inject the device's safe area insets into the web page as CSS variables.

**How it works:**

1.  **Native Side (`mobile/App.tsx`)**:
    We use `react-native-safe-area-context` to get the exact top inset value (in pixels) for the device.
    
    ```javascript
    const insets = useSafeAreaInsets();
    ```

2.  **Injection**:
    We construct a JavaScript string that sets a CSS variable `--bento-safe-top` on the `document.documentElement`. This script is injected into the WebView before the page loads using `injectedJavaScript`.

    ```javascript
    const injectedJavaScript = `
      (function() {
        document.documentElement.style.setProperty('--bento-safe-top', '${insets.top}px');
      })();
      true;
    `;
    ```

3.  **Web Side (`web/components/AppLayout.js`)**:
    The web app uses this variable to add padding to the top of the main container when running in "App Mode", preventing content from being hidden behind the status bar or notch.

    ```css
    padding-top: var(--bento-safe-top, 0px);
    ```

---

### Android Back Button Handling

To provide a native-like navigation experience on Android, we intercept the hardware back button to control the WebView's history instead of exiting the app immediately.

**Implementation Details:**

1.  **State Tracking**:
    We track whether the WebView can go back in history using the `onNavigationStateChange` prop.
    
    ```javascript
    onNavigationStateChange={(navState) => setCanGoBack(navState.canGoBack)}
    ```

2.  **Event Listener**:
    We use React Native's `BackHandler` to listen for the `hardwareBackPress` event.

3.  **Logic**:
    - If `canGoBack` is **true**: We call `webViewRef.current.goBack()` to navigate to the previous page in the WebView and return `true` to consume the event (preventing app exit).
    - If `canGoBack` is **false**: We return `false`, allowing the default behavior (exiting the app) to proceed.

    ```javascript
    const onBackPress = () => {
      if (canGoBack && webViewRef.current) {
        webViewRef.current.goBack();
        return true;
      }
      return false;
    };
    ```

---

## Features

- **BentoShell Detection**: Custom hook `useBentoShell` detects if the app is running in the native wrapper.
- **Adaptive UI**: Sidebar and Footer are automatically hidden when running in the app.
- **Bidirectional Sync**:
    - **Web -> Native**: 'Sync with Device' button sends a message to the native app.
    - **Native -> Web**: Native app confirms via Alert and sends device data back to the web page.
- **Native Polish**:
    - **Loading Indicator**: Native spinner shows while the web page is loading.
    - **Error Handling**: Friendly "Try Again" screen when the connection fails.
