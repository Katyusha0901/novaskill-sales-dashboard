import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, it } from 'vitest'
import { InfoTooltip } from './InfoTooltip/InfoTooltip'
import { SegmentedControl } from './SegmentedControl/SegmentedControl'

function ControlExample() {
  const [selected, select] = useState(1)
  return (
    <SegmentedControl
      label="Период"
      value={selected}
      onChange={select}
      options={[
        { value: 1, label: 'Первый' },
        { value: 2, label: 'Второй' },
        { value: 3, label: 'Прогноз', disabled: true },
      ]}
    />
  )
}

it('переключает доступные варианты клавиатурой и игнорирует отключённые', async () => {
  const user = userEvent.setup()
  render(<ControlExample />)
  expect(screen.getByRole('group', { name: 'Период' })).toBeVisible()
  expect(screen.getByRole('button', { pressed: true })).toHaveTextContent('Первый')
  await user.tab()
  await user.tab()
  await user.keyboard('{Enter}')
  const forecast = screen.getByRole('button', { name: 'Прогноз' })
  expect(forecast).toBeDisabled()
  await user.click(forecast)
  expect(screen.getByRole('button', { pressed: true })).toHaveTextContent('Второй')
})

it('показывает пояснение и закрывает его кнопкой, Escape и нажатием снаружи', async () => {
  const user = userEvent.setup()
  render(<InfoTooltip label="Подробнее">Описание показателя</InfoTooltip>)
  const button = screen.getByRole('button', { name: 'Подробнее' })
  const text = screen.getByText('Описание показателя')
  expect(text).not.toBeVisible()
  await user.tab()
  await user.keyboard('{Enter}')
  expect(button).toHaveAccessibleDescription('Описание показателя')
  expect(text).toBeVisible()
  await user.keyboard('{Escape}')
  expect(button).toHaveFocus()
  expect(text).not.toBeVisible()
  await user.click(button)
  expect(text).toBeVisible()
  await user.click(button)
  expect(text).not.toBeVisible()
  await user.click(button)
  await user.click(document.body)
  expect(button).toHaveAttribute('aria-expanded', 'false')
  expect(text).not.toBeVisible()
})
