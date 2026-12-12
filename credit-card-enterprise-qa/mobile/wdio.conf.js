exports.config = {
  runner: 'local', specs: ['./mobile/tests/**/*.js'], maxInstances: 1,
  capabilities: [{ platformName: 'Android', 'appium:automationName': 'UiAutomator2', 'appium:deviceName': process.env.DEVICE_NAME || 'Android Emulator', 'appium:app': process.env.APP_PATH || './app-under-test.apk', 'appium:noReset': false }],
  services: [['appium', { args: { address: '127.0.0.1', port: 4723 } }],],
  framework: 'mocha', mochaOpts: { timeout: 90000 },
  reporters: ['spec']
};
