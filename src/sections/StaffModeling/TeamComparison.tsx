import { outsourceTeam } from '../../data/salesData'
import { scenarioSettings } from '../../data/staffingConfig'
import { formatNumber, formatPercent } from '../../utils/formatting'
import { staffingBaseline } from '../../utils/staffing'
import styles from './StaffModeling.module.css'

export function TeamComparison() {
  return (
    <div className={styles.comparison}>
      <table aria-describedby="comparison-note">
        <caption>Сопоставление отделов</caption>
        <thead>
          <tr>
            <th scope="col">Показатель</th>
            <th scope="col">
              Аутсорсинг <span>Факт</span>
            </th>
            <th scope="col">
              Свой отдел <span>Расчёт</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Общий штат</th>
            <td>{outsourceTeam.headcount}</td>
            <td>
              {staffingBaseline.headcount} <span>без резерва</span>
            </td>
          </tr>
          <tr>
            <th scope="row">Менеджеров в&nbsp;смене</th>
            <td>
              {formatNumber(outsourceTeam.averageShiftSize)} <span>в среднем</span>
            </td>
            <td>
              {staffingBaseline.minimumShift} <span>минимум</span>
            </td>
          </tr>
          <tr>
            <th scope="row">Штат с резервом</th>
            <td>
              <span>Нет данных</span>
            </td>
            <td>
              {staffingBaseline.headcountWithReserve}{' '}
              <span>при резерве {formatPercent(scenarioSettings.reservePercent)}</span>
            </td>
          </tr>
        </tbody>
      </table>
      <p id="comparison-note" className={styles.note}>
        У подрядчика указана средняя смена, у своего отдела — расчётный минимум. Будущая скорость
        ответа и конверсия неизвестны.
      </p>
    </div>
  )
}
