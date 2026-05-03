import { memo } from 'react'
import { getBezierPath, type EdgeProps } from 'reactflow'
import styles from './IPMEdge.module.scss'

const IPMEdge = memo(({
  id,
  sourceX, sourceY, targetX, targetY,
  sourcePosition, targetPosition,
  data,
}: EdgeProps) => {
  const [edgePath] = getBezierPath({
    sourceX, sourceY, sourcePosition,
    targetX, targetY, targetPosition,
  })

  const d = data as { strength?: string; isNew?: boolean; relationType?: string } | undefined
  const strength = d?.strength ?? 'Medium'
  const relation = d?.relationType
  const stroke = relation === 'Investing'
    ? '#00d4aa'
    : relation === 'Collaborating'
    ? '#a855f7'
    : strength === 'Critical' ? '#e53935' : strength === 'High' ? '#f5a623' : '#8a9bb5'
  const strokeWidth = strength === 'Critical' ? 2 : strength === 'High' ? 1.5 : 1

  return (
    <path
      id={id}
      d={edgePath}
      className={`react-flow__edge-path${d?.isNew ? ` ${styles.edgeNew}` : ''}`}
      style={{ stroke, strokeWidth, fill: 'none' }}
    />
  )
})

IPMEdge.displayName = 'IPMEdge'
export default IPMEdge
