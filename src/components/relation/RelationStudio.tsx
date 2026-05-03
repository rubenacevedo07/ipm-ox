import { memo } from 'react'
import type { Edge } from 'reactflow'
import styles from './RelationStudio.module.scss'

const RELATIONS = [
  { label: 'Interested',    color: '#8a9bb5' },
  { label: 'Investing',     color: '#00d4aa' },
  { label: 'Collaborating', color: '#a855f7' },
]

type Props = {
  edge: Edge | null
  onClose: () => void
  onChange: (relationType: string) => void
}

const RelationStudio = memo(({ edge, onClose, onChange }: Props) => {
  if (!edge) return null

  const current = (edge.data as { relationType?: string } | undefined)?.relationType

  return (
    <div className={styles.panel}>
      <span className={styles.title}>Relation type</span>
      <div className={styles.options}>
        {RELATIONS.map(({ label, color }) => (
          <button
            key={label}
            className={`${styles.option}${current === label ? ` ${styles.active}` : ''}`}
            style={{ '--accent': color } as React.CSSProperties}
            onClick={() => { onChange(label); onClose() }}
          >
            {label}
          </button>
        ))}
      </div>
      <button className={styles.close} onClick={onClose}>✕</button>
    </div>
  )
})

RelationStudio.displayName = 'RelationStudio'
export default RelationStudio
