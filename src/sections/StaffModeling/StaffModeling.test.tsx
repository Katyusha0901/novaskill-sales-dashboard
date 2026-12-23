import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { App } from '../../app/App'
import { StaffModeling } from './StaffModeling'

function controls() {
  return {
    slider: screen.getByRole('slider', { name: 'Менеджеров в смене' }),
    decrease: screen.getByRole('button', { name: 'Уменьшить число менеджеров' }),
    increase: screen.getByRole('button', { name: 'Увеличить число менеджеров' }),
    results: screen.getByRole('group', { name: 'Выбранный сценарий' }),
    bar: screen.getByRole('meter', { name: 'Доступные полезные часы в день' }),
  }
}

it('при загрузке показывает минимальную достаточную смену и запас в один час', () => {
  render(<StaffModeling />)
  const { slider, results, bar } = controls()
  expect(slider).toHaveValue('7')
  expect(slider).toHaveAccessibleDescription('7 — минимум')
  expect(results).toHaveTextContent('Баланс')
  expect(results).toHaveTextContent('Запас — 1 ч в день')
  expect(within(results).getByText('6,86 ч')).toBeVisible()
  expect(within(results).getByText('+1 ч')).toBeVisible()
  expect(within(results).getByText('98%')).toBeVisible()
  expect(bar).toHaveAttribute('aria-valuetext', '49 ч при потребности 48 ч')
  expect(results).toHaveTextContent('10 чел.')
  expect(results).toHaveTextContent('Смен в неделю — 49')
})

it('пересчитывает результаты по кнопкам и сохраняет базовую потребность', async () => {
  const user = userEvent.setup()
  render(<StaffModeling />)
  const { slider, decrease, increase, results, bar } = controls()
  const baseline = screen.getByRole('region', { name: 'Базовая потребность в сотрудниках' })
  const comparison = screen.getByRole('table', { name: 'Сопоставление отделов' })
  for (const value of ['7', '10', '12']) expect(within(baseline).getByText(value)).toBeVisible()
  expect(comparison).toHaveTextContent('9,2 в среднем')
  expect(comparison).toHaveTextContent('7 минимум')
  expect(comparison).toHaveTextContent('Нет данных')
  expect(comparison).toHaveTextContent('12 при резерве 20%')
  const initial = [baseline.textContent, comparison.textContent]

  await user.click(decrease)
  expect(slider).toHaveValue('6')
  expect(within(results).getByText('Дефицит')).toBeVisible()
  expect(results).toHaveTextContent('не хватает 1 менеджера')
  expect(results).toHaveTextContent('−6 ч')
  expect(results).toHaveTextContent('114,3%')
  expect(results).toHaveTextContent('9 чел.')
  expect(bar).toHaveAttribute('aria-valuenow', '42')

  await user.click(increase)
  expect(results).toHaveTextContent('Баланс')
  await user.click(increase)
  expect(slider).toHaveValue('8')
  expect(within(results).getByText('Резерв')).toBeVisible()
  expect(results).toHaveTextContent('+8 ч')
  expect(results).toHaveTextContent('85,7%')
  expect(results).toHaveTextContent('12 чел.')
  expect(results).toHaveTextContent('Смен в неделю — 56')
  expect(bar).toHaveAttribute('aria-valuenow', '56')
  expect([baseline.textContent, comparison.textContent]).toEqual(initial)
})

it('синхронизирует ползунок с кнопками и блокирует выход за границы', async () => {
  const user = userEvent.setup()
  render(<StaffModeling />)
  const { slider, decrease, increase, results, bar } = controls()
  expect(slider).toHaveAttribute('min', '3')
  expect(slider).toHaveAttribute('max', '15')
  expect(slider).toHaveAttribute('step', '1')
  fireEvent.input(slider, { target: { value: '3' } })
  expect(decrease).toBeDisabled()
  expect(increase).toBeEnabled()
  await user.click(decrease)
  expect(slider).toHaveValue('3')
  expect(results).toHaveTextContent('228,6%')
  expect(results).toHaveTextContent('не хватает 4 менеджеров')
  expect(bar).toHaveAttribute('aria-valuenow', '21')
  fireEvent.input(slider, { target: { value: '15' } })
  expect(increase).toBeDisabled()
  expect(decrease).toBeEnabled()
  await user.click(increase)
  expect(slider).toHaveValue('15')
  expect(results).toHaveTextContent('21 чел.')
  expect(results).toHaveTextContent('45,7%')
  expect(bar).toHaveAttribute('aria-valuenow', '105')
  expect(bar).toHaveAttribute('aria-valuemax', '105')
  await user.click(decrease)
  expect(slider).toHaveValue('14')
  expect(increase).toBeEnabled()
})

it('сохраняет выбранный сценарий при переключении месяца и воронки', async () => {
  const user = userEvent.setup()
  render(<App />)
  const { slider, increase, results } = controls()
  await user.click(increase)
  const before = results.textContent
  await user.click(screen.getByRole('button', { name: 'Июнь' }))
  await user.click(screen.getByRole('button', { name: 'Горячие заявки' }))
  expect(slider).toHaveValue('8')
  expect(results.textContent).toBe(before)
})
