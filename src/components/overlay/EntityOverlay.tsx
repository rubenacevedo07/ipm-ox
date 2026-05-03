import { useState, useEffect } from 'react'
import styles from './EntityOverlay.module.scss'
import EntityPanelFull from './EntityPanelFull'

interface Props {
  selectedNodeData: Record<string, unknown> | null
  onClose: () => void
  side?: 'left' | 'right'
}

export default function EntityOverlay({ selectedNodeData, onClose, side = 'right' }: Props) {
  const isOpen = selectedNodeData != null
  const [displayData, setDisplayData] = useState<Record<string, unknown> | null>(null)

  useEffect(() => {
    if (selectedNodeData) setDisplayData(selectedNodeData)
    else setDisplayData(null)
  }, [selectedNodeData])

  if (!displayData && !isOpen) return null

  const panelClass = side === 'left' ? styles.panelLeft : styles.panel

  return (
    <div className={`${panelClass} ${isOpen ? styles.open : ''}`}>
      <button className={styles.close} onClick={onClose} aria-label="Close">×</button>
      {displayData && <EntityPanelFull data={displayData} />}
    </div>
  )
}
