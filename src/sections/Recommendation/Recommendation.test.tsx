import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { App } from '../../app/App'
import { Recommendation } from './Recommendation'

const title = 'Управленческое решение'

it('показывает решение под кнопкой и повторным нажатием скрывает его', async () => {
  const user = userEvent.setup()
  render(<Recommendation />)
  const toggle = screen.getByRole('button', { name: 'Показать рекомендацию', expanded: false })
  expect(screen.queryByRole('region', { name: title })).not.toBeInTheDocument()

  await user.click(toggle)
  const panel = screen.getByRole('region', { name: title })
  expect(panel).toBeVisible()
  expect(toggle).toHaveAttribute('aria-controls', panel.id)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  expect(toggle).toHaveAccessibleName('Скрыть рекомендацию')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  await user.click(toggle)
  expect(panel).not.toBeVisible()
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  expect(toggle).toHaveFocus()
})

it('открывается по Enter и закрывается пробелом без потери фокуса', async () => {
  const user = userEvent.setup()
  render(<Recommendation />)
  const toggle = screen.getByRole('button')
  await user.tab()
  await user.keyboard('{Enter}')
  expect(toggle).toHaveFocus()
  expect(screen.getByRole('heading', { name: title })).toBeVisible()
  await user.keyboard(' ')
  expect(toggle).toHaveFocus()
  expect(screen.queryByRole('heading', { name: title })).not.toBeInTheDocument()
})

it('показывает базовую модель, нагрузку и условия пилота независимо от других разделов', async () => {
  const user = userEvent.setup()
  render(<App />)
  const toggle = screen.getByRole('button', { name: 'Показать рекомендацию' })
  await user.click(toggle)
  const panel = screen.getByRole('region', { name: title })
  const staff = within(panel).getByRole('group', { name: 'Рекомендуемый штат' })
  for (const value of ['10', '7', '12']) expect(within(staff).getByText(value)).toBeVisible()
  expect(staff).toHaveTextContent('49 полезных часов в день')
  expect(staff).toHaveTextContent('20%')
  const load = within(panel).getByRole('group', { name: 'Распределение нагрузки' })
  expect(load).toHaveTextContent('64%')
  expect(load).toHaveTextContent('с 18:30 до 22:30')
  expect(load).toHaveTextContent('2 дня')
  const pilot = within(panel).getByRole('heading', { name: 'Поэтапный переход через пилот' })
  expect(staff).toAppearBefore(load)
  expect(load).toAppearBefore(pilot)
  expect(panel).toHaveTextContent('медиану первого касания и долю полной оплаты за 14 дней')
  expect(panel).toHaveTextContent('Резерв 20% — сценарное допущение')

  const before = panel.textContent
  await user.click(screen.getByRole('button', { name: 'Июнь' }))
  await user.click(screen.getByRole('button', { name: 'Горячие заявки' }))
  await user.click(screen.getByRole('button', { name: 'Уменьшить число менеджеров' }))
  expect(screen.getByRole('slider')).toHaveValue('6')
  expect(panel.textContent).toBe(before)
  await user.click(toggle)
  await user.click(toggle)
  expect(panel).toBeVisible()
  expect(panel.textContent).toBe(before)
  expect(screen.getByRole('slider')).toHaveValue('6')
})
