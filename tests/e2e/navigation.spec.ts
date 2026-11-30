import { expect, test } from '@playwright/test'

test('navegação principal, temas e consulta crítica', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'O que você precisa consultar?' })).toBeVisible()
  await page.getByRole('link', { name: 'Quem porta?' }).first().click()
  await page.getByLabel('Banco de origem').fill('C6')
  await expect(page.getByText('360 dias de contrato')).toBeVisible()
  await page.getByLabel('Tema: system').click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})

test('calculadora preserva resultados de referência', async ({ page }) => {
  await page.goto('/calculadora-troco')
  await page.getByText('Saldo devedor (R$)').locator('..').getByRole('textbox').fill('10000')
  await page.getByText('Parcelas restantes').locator('..').getByRole('textbox').fill('65')
  await page.getByRole('button', { name: 'Calcular' }).click()
  await expect(page.getByText('R$ 300,00')).toHaveCount(2)
  await expect(page.getByText('R$ 500,00')).toBeVisible()
})
