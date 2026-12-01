const fs = require('fs');
const path = require('path');

/**
 * Merekam seluruh test case di dalam satu modul ke dalam 1 file video .webm utuh
 * di folder `videos/` agar siap ditonton atau diunduh per modul.
 */
function useModuleVideo(test, outputFileName) {
  let context;
  let page;

  test.beforeAll(async ({ browser, baseURL }) => {
    const videosDir = path.join(__dirname, '..', 'videos');
    const tmpVideosDir = path.join(videosDir, '.tmp');
    fs.mkdirSync(tmpVideosDir, { recursive: true });

    context = await browser.newContext({
      baseURL: baseURL || 'http://securefilesharing.local',
      viewport: { width: 1280, height: 720 },
      recordVideo: {
        dir: tmpVideosDir,
        size: { width: 1280, height: 720 },
      },
    });
    page = await context.newPage();
  });

  test.beforeEach(async () => {
    page.removeAllListeners('dialog');
    page.removeAllListeners('download');
    await context.clearCookies();
    await page.goto('about:blank');
  });

  test.afterEach(async ({}, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus && page) {
      const screenshotBuffer = await page.screenshot();
      await testInfo.attach('screenshot-on-failure', {
        body: screenshotBuffer,
        contentType: 'image/png',
      });
    }
  });

  test.afterAll(async () => {
    if (!context) return;

    const video = page ? page.video() : null;
    await context.close();

    if (video) {
      const rawVideoPath = await video.path();
      const targetPath = path.join(__dirname, '..', 'videos', outputFileName);
      if (fs.existsSync(targetPath)) {
        fs.unlinkSync(targetPath);
      }
      if (fs.existsSync(rawVideoPath)) {
        fs.renameSync(rawVideoPath, targetPath);
        const sizeKB = (fs.statSync(targetPath).size / 1024).toFixed(1);
        console.log(`\n[Video Modul] Tersimpan: videos/${outputFileName} (${sizeKB} KB)`);
      }
    }
  });

  return () => page;
}

module.exports = { useModuleVideo };
