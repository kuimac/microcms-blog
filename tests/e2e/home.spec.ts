/**
 * ホームページのE2Eテスト
 */

import { test, expect } from '@playwright/test';

test('ホームページが正しく表示される', async ({ page }) => {
  await page.goto('/');
  
  // タイトルが表示されることを確認
  await expect(page.locator('h1')).toContainText('MicroCMSブログ');
  
  // ブログ一覧へのリンクが存在することを確認
  const blogLink = page.getByRole('link', { name: 'ブログ一覧へ' });
  await expect(blogLink).toBeVisible();
  
  // リンクをクリックしてブログ一覧ページに遷移
  await blogLink.click();
  await expect(page).toHaveURL(/.*\/blog/);
});

