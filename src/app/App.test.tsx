import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { App } from './App'

it('показывает заголовок отчёта', () => {
  render(<App />)

  const header = screen.getByRole('banner')
  expect(header).toHaveTextContent('NovaSkill')
  expect(header).toHaveTextContent('Июнь–август 2026')
  expect(screen.getByRole('heading', { level: 1, name: 'Собственный отдел продаж' })).toBeVisible()
})
