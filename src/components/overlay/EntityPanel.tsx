import { memo } from 'react'
import styles from './EntityOverlay.module.scss'

type Agenda = {
  title: string
  time: string
  description: string
}

type Props = {
  data: Record<string, unknown>
}

const EntityPanel = memo(({ data }: Props) => {
  const isPerson = data._type === 'person' || (data._type == null && data.archetype != null)
  const agenda = data.agenda as Agenda | undefined

  return (
    <div className={styles.body}>
      {/* Header */}
      <h2 className={styles.name}>{String(data.name ?? '')}</h2>
      <p className={styles.subtitle}>
        {isPerson
          ? [data.role, data.company].filter(Boolean).join(' · ')
          : String(data.sector ?? '')}
      </p>

      {/* Intelligence */}
      {isPerson && (
        <>
          <div className={styles.divider} />
          <span className={styles.sectionLabel}>Intelligence Score</span>
          <p className={styles.score}>{String(data.score ?? '—')}</p>

          {data.archetype && (
            <>
              <span className={styles.sectionLabel}>Archetype</span>
              <span className={styles.archetypeBadge}>{String(data.archetype)}</span>
            </>
          )}
        </>
      )}

      {/* Agenda */}
      {agenda && (
        <>
          <div className={styles.divider} />
          <span className={styles.sectionLabel}>Agenda</span>
          <p className={styles.name} style={{ fontSize: 14 }}>{agenda.title}</p>
          <p className={styles.subtitle}>{agenda.time}</p>
          {agenda.description && (
            <p className={styles.bio}>{agenda.description}</p>
          )}
        </>
      )}

      {/* Company / About fallback */}
      {!isPerson && data.description && (
        <>
          <div className={styles.divider} />
          <span className={styles.sectionLabel}>About</span>
          <p className={styles.bio}>{String(data.description)}</p>
        </>
      )}
    </div>
  )
})

EntityPanel.displayName = 'EntityPanel'
export default EntityPanel
