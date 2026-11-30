import { expect, test } from '@playwright/test'

test('capturas de validação visual', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'O que você precisa consultar?' })).toBeVisible()
  await page.screenshot({ path: 'test-results/home-light.png', fullPage: true })
  await page.getByLabel('Tema: system').click()
  await page.getByLabel('Tema: light').click()
  await page.screenshot({ path: 'test-results/home-dark.png', fullPage: true })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.reload()
  await page.screenshot({ path: 'test-results/home-mobile.png', fullPage: true })
})
