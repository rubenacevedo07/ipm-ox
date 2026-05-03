import { memo } from 'react'
import { Handle, Position, type NodeProps } from 'reactflow'
import styles from './CompanyNode.module.scss'

const CompanyNode = memo(({ data }: NodeProps) => {
  const { name, sector, isFocused } = data as {
    name: string
    sector?: string
    isFocused?: boolean
  }

  const sectorShort = sector ? sector.split('/')[0].trim() : undefined

  return (
    <div className={`${styles.wrapper}${isFocused ? ` ${styles.focused}` : ''}`}>
      <Handle type="target" position={Position.Top} style={{ opacity: 0 }} />
      <div className={styles.node}>
        <svg width="60" height="60" viewBox="0 0 60 60" className={styles.svg}>
          <rect
            x="2" y="2" width="56" height="56"
            rx="6"
            fill="#0a1628"
            stroke="#00e5ff"
            strokeWidth={isFocused ? 3 : 2}
            style={{ filter: isFocused ? 'drop-shadow(0 0 8px #00e5ff)' : undefined }}
          />
        </svg>
        {sectorShort && <span className={styles.badge}>{sectorShort}</span>}
      </div>
      <span className={styles.label}>{name}</span>
      <Handle type="source" position={Position.Bottom} style={{ opacity: 0 }} />
    </div>
  )
})

CompanyNode.displayName = 'CompanyNode'
export default CompanyNode
