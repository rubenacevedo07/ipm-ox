import { memo, useEffect, useCallback } from 'react'
import type { Edge, Node } from 'reactflow'
import styles from './StudioOverlay.module.scss'

const RELATIONS = [
  { label: 'Interested',    color: '#8a9bb5' },
  { label: 'Investing',     color: '#00d4aa' },
  { label: 'Collaborating', color: '#a855f7' },
]

type Props = {
  edge: Edge | null
  nodes: Node[]
  onClose: () => void
  onChange: (relationType: string) => void
}

const StudioOverlay = memo(({ edge, onClose, onChange }: Omit<Props, 'nodes'> & { nodes: Node[] }) => {
  useEffect(() => {
    if (!edge) return
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [edge, onClose])

  const stopPropagation = useCallback((e: React.MouseEvent) => e.stopPropagation(), [])

  if (!edge) return null

  const currentRelation = (edge.data as { relationType?: string } | undefined)?.relationType
  const strength = (edge.data as { strength?: string } | undefined)?.strength ?? 'Medium'
  const metaRelation = currentRelation ?? String(edge.label ?? 'Connection')
  const relationColor = RELATIONS.find(r => r.label === currentRelation)?.color ?? '#8a9bb5'

  return (
    <div className={styles.topBar} onClick={stopPropagation}>
      <span className={styles.studioLabel}>STUDIO RELATION</span>
      <span className={styles.edgeLabel}>{String(edge.label ?? 'Connection')}</span>
      <span className={styles.meta} style={{ color: relationColor }}>{strength} · {metaRelation}</span>
      <div className={styles.relationOptions}>
        {RELATIONS.map(({ label, color }) => (
          <button
            key={label}
            className={`${styles.relationBtn}${currentRelation === label ? ` ${styles.active}` : ''}`}
            style={{ '--accent': color } as React.CSSProperties}
            onClick={() => onChange(label)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
})

StudioOverlay.displayName = 'StudioOverlay'
export default StudioOverlay
