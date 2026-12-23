import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { App } from './App'

it('связывает подписи, описания и элементы управления с существующими элементами отчёта', () => {
  const { container } = render(<App />)

  for (const attribute of ['aria-labelledby', 'aria-describedby', 'aria-controls']) {
    for (const element of container.querySelectorAll(`[${attribute}]`)) {
      const ids = element.getAttribute(attribute)!.trim().split(/\s+/)
      for (const id of ids) {
        expect(document.getElementById(id), `${attribute}="${id}"`).not.toBeNull()
      }
    }
  }
})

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
