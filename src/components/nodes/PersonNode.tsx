import { memo } from 'react'
import { Handle, Position, type NodeProps } from 'reactflow'
import styles from './PersonNode.module.scss'

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('')
}

const PersonNode = memo(({ id, data }: NodeProps) => {
  const { name, role, isFocused } = data as {
    name: string
    role?: string
    isFocused?: boolean
  }

  const isUser = id.startsWith('user:')

  if (isUser) {
    return (
      <div className={`${styles.wrapper}${isFocused ? ` ${styles.focused}` : ''}`}>
        <Handle type="target" position={Position.Top} style={{ opacity: 0 }} />
        <div className={styles.node}>
          <svg width="60" height="60" viewBox="0 0 60 60" className={styles.svg}>
            <circle
              cx="30" cy="30" r="28"
              fill="#0a1628"
              stroke="#ff6b35"
              strokeWidth={isFocused ? 3 : 2}
              style={{ filter: isFocused ? 'drop-shadow(0 0 10px #ff6b35)' : undefined }}
            />
          </svg>
          <span className={styles.userBadge}>YOU</span>
        </div>
        <span className={styles.label}>{name}</span>
        <Handle type="source" position={Position.Bottom} style={{ opacity: 0 }} />
      </div>
    )
  }

  return (
    <div className={`${styles.wrapper}${isFocused ? ` ${styles.focused}` : ''}`}>
      <Handle type="target" position={Position.Top} style={{ opacity: 0 }} />
      <div className={styles.nodeCard}>
        <div className={styles.nodeThumb}>{getInitials(name)}</div>
        <div className={styles.nodeText}>
          <div className={styles.nodeName}>{name}</div>
          <div className={styles.nodeSub}>{role}</div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} style={{ opacity: 0 }} />
    </div>
  )
})

PersonNode.displayName = 'PersonNode'
export default PersonNode
