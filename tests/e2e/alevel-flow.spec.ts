import { expect, test } from '@playwright/test';

test.describe('Phase 2 A-Level E2E Flows', () => {
  test('filters A-Level mocks, opens Chemistry Periodic Table without resetting state, enters numeric-input safely, and scores accurately', async ({
    page,
  }) => {
    await page.goto('/mock');
    await expect(page.getByRole('heading', { name: 'สนามสอบจำลอง (Mock Exam)' })).toBeVisible();

    // Filter Curated Mocks to A-Level
    await page.getByRole('button', { name: 'A-Level', exact: true }).click();
    await expect(page.getByText('A-Level 65', { exact: true })).toBeVisible();
    await expect(page.getByText('TGAT1', { exact: true })).not.toBeVisible();

    // Start A-Level 65 Chemistry full mock (35 items / 90 min)
    const chemRow = page
      .getByText('A-Level 65 เคมี — ชุดสอบจำลองเต็มรูปแบบ #1 (35 ข้อ / 90 นาที)', { exact: true })
      .locator('xpath=ancestor::div[contains(@class, "rounded-xl")][1]');
    await chemRow.getByRole('button', { name: 'เริ่มสอบชุดนี้' }).click();

    await expect(page).toHaveURL(/\/mock\/run\/sess-/);

    // Answer Q1 and confirm timer keeps running & answer stays selected across Periodic Table dialog
    await page.getByRole('radio').first().click();
    const timerBefore = await page.getByTestId('mock-timer').innerText();
    await page.waitForTimeout(1100);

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

    // Close dialog via Escape and verify focus returns, timer ticked, and Q1 stayed checked
    await page.keyboard.press('Escape');
    await expect(
      page.getByRole('heading', { name: 'ตารางธาตุและค่าคงที่สำคัญ (A-Level เคมี)' }),
    ).not.toBeVisible();
    await expect(page.getByRole('button', { name: 'ตารางธาตุและค่าคงที่' })).toBeFocused();
    const timerAfter = await page.getByTestId('mock-timer').innerText();
    expect(timerAfter).not.toBe(timerBefore);
    await expect(page.getByRole('radio').first()).toHaveAttribute('aria-checked', 'true');

    // Jump to Q31 (first numeric-input item: answer = 58.00 g/mol)
    const isDesktop = (page.viewportSize()?.width ?? 1280) >= 1024;
    if (!isDesktop) {
      await page.getByRole('button', { name: 'ผังข้อสอบ' }).click();
    }
    await page.getByRole('button', { name: /ข้อ 31/ }).click();

    const numericField = page.getByLabel('กรอกคำตอบที่เป็นตัวเลข');
    await expect(numericField).toBeVisible();
    // Typing digits 1-5 and 'f' must NOT toggle flag shortcut
    await numericField.type('58');
    await expect(page.getByLabel('รหัสระบาย 0058.00')).toBeVisible();
    await numericField.type('f');
    await expect(page.getByRole('button', { name: 'ปักธงทบทวน' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    await expect(page.getByRole('alert')).toBeVisible();
    // Replace with valid answer 0058.00 (leading zeros accepted)
    await numericField.fill('0058.00');
    await expect(page.getByLabel('รหัสระบาย 0058.00')).toBeVisible();

    // Submit and verify score includes 5 pts for numeric-input (5 / 100 = 5%)
    await page.getByRole('button', { name: 'ส่งข้อสอบ' }).first().click();
    await page.getByRole('button', { name: 'ยืนยันส่งข้อสอบ' }).click();

    await expect(page).toHaveURL(/\/results\/sess-/);
    await expect(page.getByTestId('result-scaled-score')).toBeVisible();
    await expect(page.getByText('5/25')).toBeVisible();
  });

  test('completes Applied Science complex-mcq with ARIA radiogroups and partial-credit scoring', async ({
    page,
  }) => {
    await page.goto('/mock');
    await page.getByRole('button', { name: 'A-Level', exact: true }).click();

    const sciRow = page
      .getByText('A-Level 63 วิทยาศาสตร์ประยุกต์ — ชุดสอบจำลองเต็มรูปแบบ #1 (30 ข้อ / 90 นาที)', {
        exact: true,
      })
      .locator('xpath=ancestor::div[contains(@class, "rounded-xl")][1]');
    await sciRow.getByRole('button', { name: 'เริ่มสอบชุดนี้' }).click();

    await expect(page).toHaveURL(/\/mock\/run\/sess-/);

    // Jump to Q27 (complex-mcq, key: yes, no, yes -> answer yes, yes, yes for 2/3 = 2.1/4.2 pts)
    const isDesktop = (page.viewportSize()?.width ?? 1280) >= 1024;
    if (!isDesktop) {
      await page.getByRole('button', { name: 'ผังข้อสอบ' }).click();
    }
    await page.getByRole('button', { name: /ข้อ 27/ }).click();

    const rg1 = page.getByRole('radiogroup', { name: 'ข้อความพิจารณา 1' });
    const rg1Yes = rg1.getByRole('radio', { name: 'ใช่', exact: true });
    const rg1No = rg1.getByRole('radio', { name: 'ไม่ใช่', exact: true });
    await rg1Yes.click();
    // Verify ArrowRight toggles inside the radiogroup and does NOT jump to Q28
    await rg1Yes.focus();
    await page.keyboard.press('ArrowRight');
    await expect(rg1No).toHaveAttribute('aria-checked', 'true');
    await expect(rg1No).toBeFocused();
    await expect(rg1).toBeVisible();
    await page.keyboard.press('ArrowLeft');
    await expect(rg1Yes).toHaveAttribute('aria-checked', 'true');

    // Verify submit modal warns about partially answered complex-mcq (1/3)
    await page.getByRole('button', { name: 'ส่งข้อสอบ' }).first().click();
    await expect(page.getByText('มีข้อแบบเชิงซ้อนที่ตอบไม่ครบ 3 ข้อความจำนวน 1 ข้อ')).toBeVisible();
    await page.getByRole('button', { name: 'ยกเลิก' }).click();

    await page
      .getByRole('radiogroup', { name: 'ข้อความพิจารณา 2' })
      .getByRole('radio', { name: 'ใช่', exact: true })
      .click();
    await page
      .getByRole('radiogroup', { name: 'ข้อความพิจารณา 3' })
      .getByRole('radio', { name: 'ใช่', exact: true })
      .click();

    await page.getByRole('button', { name: 'ส่งข้อสอบ' }).first().click();
    await expect(page.getByText('มีข้อแบบเชิงซ้อนที่ตอบไม่ครบ')).toHaveCount(0);
    await page.getByRole('button', { name: 'ยืนยันส่งข้อสอบ' }).click();

    await expect(page).toHaveURL(/\/results\/sess-/);
    // 2.1 / 100 = 2.1%
    await expect(page.getByTestId('result-scaled-score')).toContainText('2.1');
    await expect(page.getByText('2.1/16.8')).toBeVisible();
    await expect(page.getByText('0.5 / 1 คะแนน')).toBeVisible();
  });

  test('renders KaTeX equations in A-Level Math 1, Chemistry, and Social History lessons (no raw LaTeX)', async ({
    page,
  }) => {
    await page.goto('/learn/alevel-math1/alevel-math1-lesson-algebra-functions');
    await expect(page.locator('.katex').first()).toBeVisible({ timeout: 10_000 });
    const text = await page.locator('article').innerText();
    expect(text).not.toContain('\\det(kA)');
    expect(text).not.toContain('$$');

    await page.goto('/learn/alevel-chem/alevel-chem-lesson-atomic-bonding');
    await expect(page.locator('.katex').first()).toBeVisible({ timeout: 10_000 });
    const chemText = await page.locator('article').innerText();
    expect(chemText).not.toContain('\\xrightarrow');

    await page.goto('/learn/alevel-soc/alevel-soc-lesson-history');
    await expect(page.locator('.katex').first()).toBeVisible({ timeout: 10_000 });
    const histText = await page.locator('article').innerText();
    expect(histText).not.toContain('$1144');
    expect(histText).not.toContain('$112');
  });

  test('preserves literal currency dollar amounts in A-Level English reading passages', async ({
    page,
  }) => {
    await page.goto('/mock');
    await page.getByRole('button', { name: 'A-Level', exact: true }).click();
    const engRow = page
      .getByText('A-Level 82 ภาษาอังกฤษ — ชุดสอบจำลองเต็มรูปแบบ #1 (80 ข้อ / 90 นาที)', {
        exact: true,
      })
      .locator('xpath=ancestor::div[contains(@class, "rounded-xl")][1]');
    await engRow.getByRole('button', { name: 'เริ่มสอบชุดนี้' }).click();
    await expect(page).toHaveURL(/\/mock\/run\/sess-/);

    const isDesktop = (page.viewportSize()?.width ?? 1280) >= 1024;
    if (!isDesktop) {
      await page.getByRole('button', { name: 'ผังข้อสอบ' }).click();
    }
    await page.getByRole('button', { name: /ข้อ 5\b/ }).click();
    await expect(page.getByText('HARBORVIEW KAYAK').first()).toBeVisible();
    await expect(page.getByText('$38 per adult | $26 for students')).toBeVisible();
    await expect(page.locator('.katex')).toHaveCount(0);
  });
});
