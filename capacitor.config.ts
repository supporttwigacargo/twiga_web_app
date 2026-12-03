import type { CapacitorConfig } from '@capacitor/cli'
import nativeVersion from './native/version.json' with { type: 'json' }

// Android and iPhone shells for the TWIGA STAR CARGO Management System.
//
// The shells load the live web app instead of a bundled copy, so every
// deploy to the website reaches installed phones the next time the app opens:
// staff never reinstall for ordinary changes. Only changes to the native
// shell itself (icons, permissions, plugins) need a new APK / iOS build; the
// web app then shows an update banner (see src/components/AppUpdateBanner.tsx).
const APP_URL = 'https://twiga-star-cargo.vercel.app'

const config: CapacitorConfig = {
  appId: 'com.twigastarcargo.app',
  appName: 'TWIGA',
  // Only used as an offline fallback; the shell normally loads APP_URL.
  webDir: 'native/offline',
  server: {
    url: APP_URL,
    cleartext: false,
    errorPath: 'index.html',
  },
  android: {
    // Lets the web app recognise the Android shell and its version.
    appendUserAgent: `TwigaApp/android/${nativeVersion.version}`,
  },
  ios: {
    appendUserAgent: `TwigaApp/ios/${nativeVersion.version}`,
    contentInset: 'automatic',
  },
}

export default config
