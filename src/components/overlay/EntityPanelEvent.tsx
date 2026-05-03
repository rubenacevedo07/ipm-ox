import { memo } from 'react'
import styles from './EntityPanelEvent.module.scss'

type Connection = {
  name: string
  type: string
}

type Timeline = {
  name: string
  percentage: number
}

type Props = {
  data: {
    name: string
    role: string
    photo?: string
    affects?: string
    connections?: Connection[]
    timelines?: Timeline[]
  }
  isOpen?: boolean
  onClose?: () => void
}

const EntityPanelEvent = memo(({ data, isOpen = false, onClose }: Props) => {
  return (
    <div className={`${styles.panel} ${isOpen ? styles.visible : ''}`}>
      {onClose && (
        <button className={styles.close} onClick={onClose} aria-label="Close">×</button>
      )}

      {data.photo && (
        <div className={styles.photo}>
          <img src={data.photo} alt={data.name} />
        </div>
      )}

      <div className={styles.body}>
        <div className={styles.name}>{data.name}</div>
        <div className={styles.role}>{data.role}</div>
        {data.affects && <div className={styles.affects}>{data.affects}</div>}

        {data.connections && data.connections.length > 0 && (
          <div className={styles.section}>
            <div className={styles.sectionTitle}>Active Connections</div>
            {data.connections.map((c, i) => (
              <div key={i} className={styles.connection}>
                <span className={styles.connectionName}>{c.name}</span>
                <span className={styles.connectionType}>{c.type}</span>
              </div>
            ))}
          </div>
        )}

        {data.timelines && data.timelines.length > 0 && (
          <div className={styles.section}>
            <div className={styles.sectionTitle}>Active Timelines</div>
            {data.timelines.map((t, i) => (
              <div key={i} className={styles.timeline}>
                <div className={styles.timelineHeader}>
                  <span className={styles.timelineName}>{t.name}</span>
                  <span className={styles.timelinePct}>{t.percentage}%</span>
                </div>
                <div className={styles.timelineTrack}>
                  <div className={styles.timelineFill} style={{ width: `${t.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
})

EntityPanelEvent.displayName = 'EntityPanelEvent'
export default EntityPanelEvent
