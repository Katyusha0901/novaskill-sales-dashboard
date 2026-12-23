import { Header } from '../components/Header/Header'
import { CurrentSituation } from '../sections/CurrentSituation/CurrentSituation'
import styles from './App.module.css'

export function App() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <h1>Собственный отдел продаж</h1>
        <CurrentSituation />
      </main>
    </>
  )
}
