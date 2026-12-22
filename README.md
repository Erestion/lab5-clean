# Lab 5: Mobile Test Automation with Appium 2 and WebdriverIO 8

Automated end-to-end tests for the Android **API Demos** app.

## Test scenarios
1. **Views → Auto Complete → Screen Top**: finds the text field using several locator strategies, enters a country name and verifies it.
2. **Preference → Preference dependencies**: enables WiFi, saves a network name and verifies that it is kept.
3. **App → Alert Dialogs**: opens a dialog, checks its title and closes it.

## Requirements
- Node.js 22
- JDK 21
- Android SDK with `ANDROID_HOME` and `JAVA_HOME` set
- Running Android emulator (API 33)

## Setup
```bash
npm ci
npx appium driver list --installed
```

If `uiautomator2` is not listed, install it:
```bash
npx appium driver install --source=npm appium-uiautomator2-driver@4.2.9
```

## Run tests
```bash
npx wdio run ./wdio.conf.js
```