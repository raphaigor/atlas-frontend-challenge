import { expect, test } from '@playwright/test'

test('exibe skeletons antes de renderizar a primeira página de cards', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByTestId('skeleton-grid')).toBeVisible()
  await expect(page.getByTestId('professional-card')).toHaveCount(24)
  await expect(page.getByTestId('loading-status')).toContainText('Role para ver mais profissionais')
})

test('filtra profissionais e exibe o estado vazio', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByTestId('professional-card')).toHaveCount(24)

  await page.getByTestId('search-input').fill('Mentor de carreira')
  await expect(page.getByTestId('professional-card').first()).toContainText('Mentor de carreira')

  await page.getByTestId('search-input').fill('resultado impossivel 123')
  await expect(page.getByTestId('empty-state')).toBeVisible()
  await expect(page.getByTestId('empty-state')).toContainText('Nenhum profissional encontrado')
})

test('carrega mais cards com scroll infinito e abre o perfil do profissional', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByTestId('professional-card')).toHaveCount(24)

  await page.getByTestId('infinite-scroll-sentinel').scrollIntoViewIfNeeded()
  await expect(page.getByTestId('professional-card')).toHaveCount(48)

  await page.getByTestId('professional-card').first().getByRole('link').click()
  await expect(page).toHaveURL(/\/profissionais\/\d+/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Servicos' })).toBeVisible()
  await expect(page.locator('.gallery img')).toHaveCount(3)
})

test('salva profissionais favoritos e exibe a listagem dedicada', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByTestId('professional-card')).toHaveCount(24)

  await page.getByTestId('favorite-toggle').first().click()
  await expect(page.getByTestId('favorites-nav-link')).toContainText('1')

  await page.getByTestId('favorites-nav-link').click()
  await expect(page).toHaveURL(/\/favoritos/)
  await expect(page.getByTestId('favorites-grid')).toBeVisible()
  await expect(page.getByTestId('professional-card')).toHaveCount(1)

  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.getByTestId('professional-card')).toHaveCount(1)

  await page.getByTestId('favorite-toggle').first().click()
  await expect(page.getByTestId('favorites-empty-state')).toBeVisible()
  await expect(page.getByTestId('favorites-nav-link')).toContainText('0')
})
