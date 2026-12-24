import { expect, test } from '@playwright/test';

test.describe('PrepPass TH Core E2E Flows', () => {
  test('completes a mock exam, survives mid-exam refresh, and shows accurate results', async ({
    page,
  }) => {
    await page.goto('/mock');
    await expect(page.getByRole('heading', { name: 'สนามสอบจำลอง (Mock Exam)' })).toBeVisible();

    // Start first curated mock (TGAT1)
    await page.getByRole('button', { name: 'เริ่มสอบชุดนี้' }).first().click();
    await expect(page).toHaveURL(/\/mock\/run\/sess-/);
    await expect(page.getByTestId('mock-timer')).toBeVisible();

    // Answer Q1 (choice A is correct for tgat1-m1-qr-001) and flag it
    await page.getByRole('radio').first().click();
    await page.getByRole('button', { name: 'ปักธงทบทวน' }).click();
    await expect(page.getByRole('button', { name: 'ปักธงแล้ว' })).toBeVisible();

    // Go to Q2
    await page.getByRole('button', { name: 'ถัดไป' }).click();
    await expect(page.getByText('ข้อ 2 /')).toBeVisible();

    // Refresh mid-exam and verify resume works
    await page.reload();
    await expect(page).toHaveURL(/\/mock\/run\/sess-/);
    await expect(page.getByText('ข้อ 2 /')).toBeVisible();
    await expect(page.getByTestId('mock-timer')).toBeVisible();

    // Answer Q2 (choice B is correct for tgat1-m1-tc-002)
    await page.getByRole('radio').nth(1).click();

    // Submit mock
    await page.getByRole('button', { name: 'ส่งข้อสอบ' }).first().click();
    await page.getByRole('button', { name: 'ยืนยันส่งข้อสอบ' }).click();

    // Verify Results Page (scaled score, official score, explanations)
    await expect(page).toHaveURL(/\/results\/sess-/);
    await expect(page.getByRole('heading', { name: 'สรุปผลคะแนนและการวิเคราะห์' })).toBeVisible();
    await expect(page.getByTestId('result-scaled-score')).toContainText('/ 100');
    await expect(page.getByText('คะแนนตามเกณฑ์วิชา')).toBeVisible();
    await expect(page.getByText('เฉลยละเอียดทุกข้อ')).toBeVisible();
    await expect(page.getByText('เฉลยและคำอธิบายละเอียด').first()).toBeVisible();
  });

  test('auto-submits mock when time expires', async ({ page, context }) => {
    await page.goto('/mock');
    await page.getByRole('button', { name: 'เริ่มสอบชุดนี้' }).first().click();
    await expect(page).toHaveURL(/\/mock\/run\/sess-/);
    const runUrl = page.url();

    // Close the runner without firing its beforeunload autosave, then backdate the
    // persisted session from a fresh tab so the resumed attempt is already expired.
    await page.close({ runBeforeUnload: false });
    const resumer = await context.newPage();
    await resumer.goto('/mock');
    await resumer.evaluate(async () => {
      await new Promise<void>((resolve, reject) => {
        const req = indexedDB.open('PrepPassTH_DB');
        req.onerror = () => reject(req.error);
        req.onsuccess = () => {
          const db = req.result;
          const tx = db.transaction('sessions', 'readwrite');
          const store = tx.objectStore('sessions');
          const getAll = store.getAll();
          getAll.onsuccess = () => {
            for (const s of getAll.result) {
              if (s.status !== 'in_progress') continue;
              s.remainingSec = 1;
              s.lastSavedAt = Date.now() - 60_000;
              store.put(s);
            }
          };
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        };
      });
    });

    await resumer.goto(runUrl);
    await expect(resumer).toHaveURL(/\/results\/sess-/, { timeout: 10_000 });
    await expect(resumer.getByTestId('result-scaled-score')).toBeVisible();
  });

  test('has zero horizontal overflow at 320px width across core pages', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    for (const route of [
      '/',
      '/onboarding',
      '/learn',
      '/practice',
      '/mock',
      '/review',
      '/settings',
    ]) {
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflow, `Route ${route} should not overflow horizontally at 320px`).toBe(false);
    }
  });
});
