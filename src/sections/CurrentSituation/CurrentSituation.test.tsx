import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { CurrentSituation } from './CurrentSituation'

it('сохраняет факт и прогноз на графике, разрешая выбор только фактических месяцев', async () => {
  const user = userEvent.setup()
  render(<CurrentSituation />)
  const period = within(screen.getByRole('group', { name: 'Период' }))
  const trend = screen.getByRole('figure', { name: 'Динамика обращений' })
  const chart = within(trend).getByRole('img')
  expect(chart).toHaveAccessibleName(/июнь — 92 и 9, июль — 127 и 14, август — 176 и 18/)
  expect(chart).toHaveAccessibleName(
    /сентябрь \(прогноз\) — 218 и 23, октябрь \(прогноз\) — 260 и 27/,
  )
  for (const name of ['Сентябрь', 'Октябрь']) {
    const button = period.getByRole('button', { name })
    expect(button).toBeDisabled()
    await user.click(button)
  }
  expect(period.getByRole('button', { pressed: true })).toHaveTextContent('Август')
  expect(screen.getByText('+91,3%')).toBeVisible()
  expect(screen.getByText('+100%')).toBeVisible()
  expect(screen.getByText('+38,6%')).toBeVisible()
  expect(screen.getByText('+28,6%')).toBeVisible()
  expect(trend).toHaveTextContent('9,8 контакта')
})

it('меняет показатели и сводку, сохраняя показатели команды и пиков', async () => {
  const user = userEvent.setup()
  render(<CurrentSituation />)
  const team = screen.getByRole('figure', { name: 'Текущая аутсорсинговая команда' })
  const peaks = screen.getByRole('group', { name: 'Пиковая нагрузка' })
  const trend = screen.getByRole('figure', { name: 'Динамика обращений' })
  const july = screen.getByRole('button', { name: 'Июль' })
  await user.click(july)
  expect(july).toHaveFocus()
  expect(july).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getAllByText('+38%')).toHaveLength(2)
  expect(screen.getAllByText('+55,6%')).toHaveLength(2)
  expect(trend).toHaveTextContent('9,1 контакта')

  await user.click(screen.getByRole('button', { name: 'Июнь' }))
  expect(screen.getAllByText('Базовый период')).toHaveLength(2)
  expect(screen.getAllByText('Нет данных за май')).toHaveLength(2)
  expect(screen.getByText('92 в день')).toBeVisible()
  expect(screen.getByText('9 в день')).toBeVisible()
  expect(trend).toHaveTextContent('10,2 контакта')
  expect(within(trend).getByRole('img')).toHaveAccessibleName(/октябрь \(прогноз\) — 260 и 27/)
  expect(within(team).getByText('~60')).toBeVisible()
  expect(within(team).getAllByText('~1 000')).toHaveLength(2)
  expect(team).toHaveTextContent('18:30–22:30')
  expect(team).toHaveTextContent('64%')
  for (const value of ['420', '690', '86']) expect(within(peaks).getByText(value)).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Август' }))
  expect(screen.getByText('176 в день')).toBeVisible()
  expect(screen.getByText('18 в день')).toBeVisible()
})

it('показывает точные расчёты за день по запросу', async () => {
  const user = userEvent.setup()
  render(<CurrentSituation />)
  const button = screen.getByRole('button', { name: 'Как рассчитаны показатели команды' })
  await user.click(button)
  expect(button).toHaveAccessibleDescription(/9,2 × 6,2 = 57,04.*883,2.*1\s085,6.*128 минут/)
  await user.keyboard('{Escape}')
  expect(button).toHaveAttribute('aria-expanded', 'false')
})
