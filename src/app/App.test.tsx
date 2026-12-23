import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { App } from './App'

it('показывает заголовок отчёта', () => {
  render(<App />)

  expect(screen.getByRole('heading', { level: 1, name: 'Собственный отдел продаж' })).toBeVisible()
})
