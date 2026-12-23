import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { App } from './App'

it('показывает заголовок отчёта', () => {
  render(<App />)

  const header = screen.getByRole('banner')
  expect(header).toHaveTextContent('NovaSkill')
  expect(header).toHaveTextContent('Июнь–август 2026')
  expect(screen.getByRole('heading', { level: 1, name: 'Собственный отдел продаж' })).toBeVisible()
})

it('переводит фокус с последнего фактического месяца на фильтр воронки', async () => {
  const user = userEvent.setup()
  render(<App />)

  for (const name of ['Июнь', 'Июль', 'Август', 'Все']) {
    await user.tab()
    expect(screen.getByRole('button', { name })).toHaveFocus()
  }
})
