import path from 'node:path';

export const config = {
  runner: 'local',
  port: 4723,
  specs: ['./test/*.e2e.js'],
  maxInstances: 1,
  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android Emulator',
    'appium:app': path.resolve('app/ApiDemos-debug.apk'),
  }],
  services: ['appium'],          // сам запускає Appium-сервер
  framework: 'mocha',
  logLevel: 'warn',
  reporters: ['spec'],
  waitforTimeout: 10000,
  mochaOpts: { timeout: 120000 },
};