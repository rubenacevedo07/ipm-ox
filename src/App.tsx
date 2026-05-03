import IPMGraph from './IPMGraph'
import { EVENT_NODES, EVENT_EDGES } from '@/config/eventConfig'
import styles from './App.module.scss'

export default function App() {
  return (
    <div className={styles.app}>
      <IPMGraph nodes={EVENT_NODES} edges={EVENT_EDGES} />
    </div>
  )
}
