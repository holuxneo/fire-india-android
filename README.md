# FIRE India for Android

An offline Android wrapper around the FIRE India planner. The whole app lives in
`app/src/main/assets/www/` (index.html, Chart.js and the Manrope font are bundled), and
`MainActivity.java` shows it in a WebView. No permissions, no network needed.

## Build the APK
**Android Studio:** File > Open this folder, wait for Gradle sync, then Run (or Build > Build APK).

**GitHub (no PC tooling):** push this folder to a repo, open Actions > Build APK > Run workflow,
then download the `fire-india-apk` artifact and install the APK (allow "install unknown apps").

The APK is debug-signed, fine for sideloading. For the Play Store, create a release keystore
and raise targetSdk to the level Play currently requires.

## Update the app
Replace `app/src/main/assets/www/index.html` with a newer version and rebuild.


## Phase 4 release checks

The GitHub Actions build runs node scripts/validate-web.js before Gradle. This dependency-free check validates the mobile HTML shell, core UI mounts, inline JavaScript syntax, required local assets, and absence of app-owned network request APIs. The Android WebView blocks network loads and only opens explicit HTTP(S) links in the external browser.

The app stores planning data in WebView local storage on the device. This is not encrypted financial storage: protect the device with its screen lock, and avoid shared or compromised devices for sensitive plans.
