import { useState, useCallback, useMemo, useEffect, lazy, Suspense } from 'react'
import ReactFlow, { useReactFlow, ReactFlowProvider, type Node, type Edge } from 'reactflow'
import 'reactflow/dist/style.css'
import PersonNode from '@/components/nodes/PersonNode'
import CompanyNode from '@/components/nodes/CompanyNode'
import IPMEdge from '@/components/edges/IPMEdge'
import EntityOverlay from '@/components/overlay/EntityOverlay'
import EntityPanelEvent from '@/components/overlay/EntityPanelEvent'
import styles from './IPMGraph.module.scss'

const StudioOverlay = lazy(() => import('@/components/studio/StudioOverlay'))

type IPMGraphProps = {
  nodes: Node[]
  edges: Edge[]
}

const nodeTypes = {
  person: PersonNode,
  company: CompanyNode,
}

const edgeTypes = {
  ipm: IPMEdge,
}

const RELATION_TYPES = ['Interested', 'Investing', 'Collaborating']

function IPMGraphInner({ nodes, edges }: IPMGraphProps) {
  const { screenToFlowPosition } = useReactFlow()
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null)
  const [selectedNodeData, setSelectedNodeData] = useState<Record<string, unknown> | null>(null)
  const [userNodes, setUserNodes] = useState<Node[]>(() => {
    try { return JSON.parse(localStorage.getItem('ipm_user_nodes') ?? 'null') ?? [] }
    catch { return [] }
  })
  const [userEdges, setUserEdges] = useState<Edge[]>(() => {
    try { return JSON.parse(localStorage.getItem('ipm_user_edges') ?? 'null') ?? [] }
    catch { return [] }
  })
  const [selectedEdge, setSelectedEdge] = useState<Edge | null>(null)
  const [studioSource, setStudioSource] = useState<Record<string, unknown> | null>(null)
  const [studioTarget, setStudioTarget] = useState<Record<string, unknown> | null>(null)

  useEffect(() => {
    localStorage.setItem('ipm_user_nodes', JSON.stringify(userNodes))
  }, [userNodes])

  useEffect(() => {
    localStorage.setItem('ipm_user_edges', JSON.stringify(userEdges))
  }, [userEdges])

  console.log('USER NODES:', userNodes)

  const graphNodes = useMemo(
    () => [...nodes, ...userNodes].map(n => ({
      ...n,
      data: { ...n.data, isFocused: n.id === focusedNodeId },
    })),
    [focusedNodeId, nodes, userNodes]
  )

  const allEdges = useMemo(
    () => [...edges, ...userEdges],
    [edges, userEdges]
  )

  const clearSelection = useCallback(() => {
    setFocusedNodeId(null)
    setSelectedNodeData(null)
  }, [])

  const onNodeClick = useCallback(
    (_: unknown, node: { id: string; type?: string; data: Record<string, unknown> }) => {
      if (!node?.id) return
      setFocusedNodeId(node.id)
      setSelectedNodeData({ ...node.data, _type: node.type })

      const userNode = userNodes[0]
      if (!userNode) return
      if (node.id === userNode.id) return
      if (node.id.startsWith('user:')) return

      const exists = userEdges.some(e => e.source === userNode.id && e.target === node.id)
      if (exists) return

      const relation = RELATION_TYPES[userEdges.length % RELATION_TYPES.length]
      const newEdge: Edge = {
        id: `user-edge-${Date.now()}`,
        source: userNode.id,
        target: node.id,
        type: 'ipm',
        label: relation,
        data: { strength: 'Medium', relationType: relation, isNew: true },
      }
      setUserEdges(prev => [...prev, newEdge])
      setTimeout(() => {
        setUserEdges(prev =>
          prev.map(e => e.id === newEdge.id ? { ...e, data: { ...e.data, isNew: false } } : e)
        )
      }, 250)
    },
    [userNodes, userEdges]
  )

  const allNodes = useMemo(() => [...nodes, ...userNodes], [nodes, userNodes])

  const onEdgeClick = useCallback((_: unknown, edge: Edge) => {
    setSelectedEdge(edge)
    const src = allNodes.find(n => n.id === edge.source)
    const tgt = allNodes.find(n => n.id === edge.target)
    setStudioSource(src ? { ...src.data, _type: src.type } : null)
    setStudioTarget(tgt ? { ...tgt.data, _type: tgt.type } : null)
  }, [allNodes])

  const updateRelation = useCallback((relationType: string) => {
    setUserEdges(prev =>
      prev.map(e =>
        e.id === selectedEdge?.id
          ? { ...e, label: relationType, data: { ...e.data, relationType } }
          : e
      )
    )
    setSelectedEdge(prev =>
      prev ? { ...prev, label: relationType, data: { ...prev.data, relationType } } : null
    )
  }, [selectedEdge])

  const closeStudio = useCallback(() => {
    setSelectedEdge(null)
    setStudioSource(null)
    setStudioTarget(null)
  }, [])

  const onPaneClick = useCallback(() => {
    clearSelection()
    setSelectedEdge(null)
    setStudioSource(null)
    setStudioTarget(null)
  }, [clearSelection])

  const onDoubleClick = useCallback((event: React.MouseEvent) => {
    console.log('DOUBLE CLICK OK')
    const position = screenToFlowPosition({ x: event.clientX, y: event.clientY })
    const newNode: Node = {
      id: `user:${Date.now()}`,
      type: 'person',
      position,
      data: { name: 'You', role: 'Explorer', score: 50, archetype: 'USER' },
    }
    setUserNodes(prev => {
      if (prev.length === 0) return [newNode]
      return [{ ...prev[0], position: newNode.position }]
    })
  }, [screenToFlowPosition, userNodes])

  return (
    <div className={styles.wrapper}>
      <div className={styles.graphContainer}>
        <ReactFlow
          nodes={graphNodes}
          edges={allEdges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodeClick={onNodeClick}
          onEdgeClick={onEdgeClick}
          onPaneClick={onPaneClick}
          onDoubleClick={onDoubleClick}
          fitView
          minZoom={0.5}
          maxZoom={2}
          proOptions={{ hideAttribution: true }}
        />
        {focusedNodeId === null && (
          <div className={styles.hint}>Click a node to explore the network</div>
        )}
      </div>
      <EntityPanelEvent
        isOpen={selectedNodeData != null}
        onClose={clearSelection}
        data={{
          name: String(selectedNodeData?.name ?? ''),
          role: String(selectedNodeData?.role ?? selectedNodeData?.sector ?? ''),
          affects: selectedNodeData?.archetype ? String(selectedNodeData.archetype) : undefined,
        }}
      />
      <EntityOverlay selectedNodeData={studioSource} onClose={closeStudio} side="left" />
      <EntityOverlay selectedNodeData={studioTarget} onClose={closeStudio} />
      <Suspense fallback={null}>
        <StudioOverlay edge={selectedEdge} nodes={allNodes} onClose={closeStudio} onChange={updateRelation} />
      </Suspense>
    </div>
  )
}

export default function IPMGraph({ nodes, edges }: IPMGraphProps) {
  return (
    <ReactFlowProvider>
      <IPMGraphInner nodes={nodes} edges={edges} />
    </ReactFlowProvider>
  )
}
