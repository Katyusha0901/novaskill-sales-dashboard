import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { App } from '../../app/App'
import { ProblemAnalysis } from './ProblemAnalysis'

it('разделяет сроки обработки и категории первого ответа', () => {
  render(<ProblemAnalysis />)
  expect(screen.getByText('8 ч 40 мин')).toBeVisible()
  const speed = within(screen.getByRole('figure', { name: 'Скорость ответа' }))
  expect(speed.getByRole('img')).toHaveAccessibleName(/6% за 15 минут.*34% за 3 рабочих часа/)
  const first = within(screen.getByRole('figure', { name: 'Первый ответ' }))
  expect(first.getByRole('img')).toHaveAccessibleName(/65%.*автоматика.*Остальные.*35%/)
  expect(first.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
    'Отвечает автоматика',
    'Остальные',
  ])
})

it('сравнивает обе воронки на общей шкале от входящих до полной оплаты', () => {
  render(<ProblemAnalysis />)
  expect(screen.getByRole('button', { name: 'Все', pressed: true })).toBeVisible()
  expect(screen.getAllByRole('meter')).toHaveLength(8)
  const stages = [
    ['Входящие', 100, 100],
    ['Начали диалог', 64, 82],
    ['Оформили заказ или внесли деньги', 18, 61],
    ['Полностью оплатили за 14 дней', 7, 43],
  ] as const
  for (const [label, warm, hot] of stages) {
    expect(screen.getByRole('meter', { name: `${label} — Тёплые контакты` })).toHaveAttribute(
      'aria-valuenow',
      String(warm),
    )
    expect(screen.getByRole('meter', { name: `${label} — Горячие заявки` })).toHaveAttribute(
      'aria-valuenow',
      String(hot),
    )
  }
  expect(screen.getByText('в 6,1 раза выше')).toBeVisible()
})

it('переключает серии и легенду независимо от периода, затем возвращает сравнение', async () => {
  const user = userEvent.setup()
  render(<App />)
  const funnel = within(screen.getByRole('region', { name: 'Воронка продаж' }))
  const legend = funnel.getByRole('list', { name: 'Типы обращений' })
  const warm = screen.getByRole('button', { name: 'Тёплые контакты' })
  await user.click(warm)
  expect(warm).toHaveFocus()
  expect(legend).toHaveTextContent(/^Тёплые контакты$/)
  expect(funnel.getAllByRole('meter')).toHaveLength(4)
  expect(funnel.queryByRole('meter', { name: /Горячие заявки/ })).not.toBeInTheDocument()
  expect(screen.queryByText('в 6,1 раза выше')).not.toBeInTheDocument()

  await user.keyboard('{Tab}{Enter}')
  expect(screen.getByRole('button', { name: 'Горячие заявки', pressed: true })).toHaveFocus()
  expect(legend).toHaveTextContent(/^Горячие заявки$/)
  expect(funnel.getAllByRole('meter')).toHaveLength(4)
  expect(funnel.queryByRole('meter', { name: /Тёплые контакты/ })).not.toBeInTheDocument()
  const problems = screen.getByRole('region', { name: 'Выявление проблем' })
  const before = problems.textContent
  await user.click(screen.getByRole('button', { name: 'Июнь' }))
  expect(problems.textContent).toBe(before)
  await user.click(screen.getByRole('button', { name: 'Все' }))
  expect(funnel.getAllByRole('meter')).toHaveLength(8)
  expect(within(legend).getAllByRole('listitem')).toHaveLength(2)
  expect(screen.getByText('в 6,1 раза выше')).toBeVisible()
  expect(screen.getByRole('button', { name: 'Июнь', pressed: true })).toBeVisible()
})
