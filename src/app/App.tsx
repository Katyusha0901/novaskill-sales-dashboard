import { Header } from '../components/Header/Header'
import { CurrentSituation } from '../sections/CurrentSituation/CurrentSituation'
import { ProblemAnalysis } from '../sections/ProblemAnalysis/ProblemAnalysis'
import { StaffModeling } from '../sections/StaffModeling/StaffModeling'
import { Recommendation } from '../sections/Recommendation/Recommendation'
import styles from './App.module.css'

export function App() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <h1>Собственный отдел продаж</h1>
        <CurrentSituation />
        <ProblemAnalysis />
        <StaffModeling />
        <Recommendation />
      </main>
    </>
  )
}
