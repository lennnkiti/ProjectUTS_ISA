const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://securefilesharing.local',
    viewport: { width: 1280, height: 720 },
    trace: 'off',
    screenshot: 'off',
    video: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          slowMo: 350, // Jeda antar aksi agar transisi terlihat rapi saat direkam
          args: ['--host-resolver-rules=MAP securefilesharing.local 127.0.0.1'],
        },
      },
    },
  ],
});
