import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { StaffCalculator } from './StaffCalculator'
import { StaffingCards } from './StaffingCards'
import { TeamComparison } from './TeamComparison'
import styles from './StaffModeling.module.css'

export function StaffModeling() {
  return (
    <section className={styles.section} aria-labelledby="model-title">
      <SectionHeading id="model-title" title="Моделирование собственного отдела" />
      <StaffCalculator />
      <StaffingCards />
      <TeamComparison />
    </section>
  )
}
