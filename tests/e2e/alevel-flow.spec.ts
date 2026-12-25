import { expect, test } from '@playwright/test';

test.describe('Phase 2 A-Level E2E Flows', () => {
  test('filters A-Level mocks, opens Chemistry Periodic Table, enters numeric-input, and scores 100%', async ({
    page,
  }) => {
    await page.goto('/mock');
    await expect(page.getByRole('heading', { name: 'สนามสอบจำลอง (Mock Exam)' })).toBeVisible();

    // Filter Curated Mocks to A-Level
    await page.getByRole('button', { name: 'A-Level', exact: true }).click();
    await expect(page.getByText('A-Level 65', { exact: true })).toBeVisible();
    await expect(page.getByText('TGAT1', { exact: true })).not.toBeVisible();

    // Start A-Level 65 Chemistry seed mock
    const chemRow = page
      .getByText('A-Level 65 เคมี — ชุดตัวอย่าง (Seed)', { exact: true })
      .locator('xpath=ancestor::div[contains(@class, "rounded-xl")][1]');
    await chemRow.getByRole('button', { name: 'เริ่มสอบชุดนี้' }).click();

    await expect(page).toHaveURL(/\/mock\/run\/sess-/);

    // Open Periodic Table & Constants reference modal
    await page.getByRole('button', { name: 'ตารางธาตุและค่าคงที่' }).click();
    await expect(
      page.getByRole('heading', { name: 'ตารางธาตุและค่าคงที่สำคัญ (A-Level เคมี)' }),
    ).toBeVisible();

    // Search for Sodium (Na)
    await page.getByPlaceholder(/ค้นหาสัญลักษณ์/).fill('Na');
    await page.getByRole('button', { name: /11 Na/ }).click();
    await expect(page.getByText(/โซเดียม \(เลขอะตอม 11\)/)).toBeVisible();

    // Switch to Constants tab
    await page.getByRole('tab', { name: 'ค่าคงที่สำคัญ' }).click();
    await expect(page.getByText('เลขอาโวกาโดร')).toBeVisible();

    // Close dialog via Escape
    await page.keyboard.press('Escape');
    await expect(
      page.getByRole('heading', { name: 'ตารางธาตุและค่าคงที่สำคัญ (A-Level เคมี)' }),
    ).not.toBeVisible();

    // Q1: oxidation number of S in H2SO4 -> D (+6)
    await page.getByRole('radio').nth(3).click();
    await page.getByRole('button', { name: 'ถัดไป' }).click();

    // Q2: titration 25.0 mL -> B
    await page.getByRole('radio').nth(1).click();
    await page.getByRole('button', { name: 'ถัดไป' }).click();

    // Q3: numeric-input -> 2.80 (verify accessible input and TCAS 6-box preview updates)
    const numericField = page.getByLabel('กรอกคำตอบที่เป็นตัวเลข');
    await expect(numericField).toBeVisible();
    await numericField.fill('2.80');
    await expect(page.getByLabel('รหัสระบาย 0002.80')).toBeVisible();

    // Submit and verify 100 / 100
    await page.getByRole('button', { name: 'ส่งข้อสอบ' }).first().click();
    await page.getByRole('button', { name: 'ยืนยันส่งข้อสอบ' }).click();

    await expect(page).toHaveURL(/\/results\/sess-/);
    await expect(page.getByTestId('result-scaled-score')).toContainText('100');
  });

  test('completes Applied Science complex-mcq with partial-credit scoring', async ({ page }) => {
    await page.goto('/mock');
    await page.getByRole('button', { name: 'A-Level', exact: true }).click();

    const sciRow = page
      .getByText('A-Level 63 วิทยาศาสตร์ประยุกต์ — ชุดตัวอย่าง (Seed)', { exact: true })
      .locator('xpath=ancestor::div[contains(@class, "rounded-xl")][1]');
    await sciRow.getByRole('button', { name: 'เริ่มสอบชุดนี้' }).click();

    await expect(page).toHaveURL(/\/mock\/run\/sess-/);

    // Q1: MCQ -> B (correct, 3.2 pts)
    await page.getByRole('radio').nth(1).click();
    await page.getByRole('button', { name: 'ถัดไป' }).click();

    // Q2: complex-mcq (answers: yes, yes, no) -> answer yes, yes, yes (2/3 = 50% = 2.1/4.2 pts)
    await page
      .getByRole('radiogroup', { name: 'ข้อความพิจารณา 1' })
      .getByRole('radio', { name: 'ใช่', exact: true })
      .click();
    await page
      .getByRole('radiogroup', { name: 'ข้อความพิจารณา 2' })
      .getByRole('radio', { name: 'ใช่', exact: true })
      .click();
    await page
      .getByRole('radiogroup', { name: 'ข้อความพิจารณา 3' })
      .getByRole('radio', { name: 'ใช่', exact: true })
      .click();

    await page.getByRole('button', { name: 'ส่งข้อสอบ' }).first().click();
    await page.getByRole('button', { name: 'ยืนยันส่งข้อสอบ' }).click();

    await expect(page).toHaveURL(/\/results\/sess-/);
    // (3.2 + 2.1) / (3.2 + 4.2) = 5.3 / 7.4 = 71.62%
    await expect(page.getByTestId('result-scaled-score')).toContainText('71.6');
  });
});
