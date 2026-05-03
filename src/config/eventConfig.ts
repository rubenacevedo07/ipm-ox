import type { Node, Edge } from 'reactflow'

export const EVENT_CONFIG = {
  name: 'Oxford Tech Week',
  date: 'May 2026',
  location: 'Oxford, UK',
}

export const EVENT_NODES: Node[] = [
  { id: 'person:ali', type: 'person', position: { x: 300, y: 100 },
    data: { name: 'Ali El Kaafarani', role: 'Founder & CEO', company: 'PQShield',
            archetype: 'DEEP TECH', score: 78,
            bio: 'Leader in post-quantum cryptography securing next-gen digital infrastructure.' } },

  { id: 'person:bob', type: 'person', position: { x: 620, y: 120 },
    data: { name: 'Bob Goodson', role: 'Founder', company: 'Quid',
            archetype: 'AI / DATA', score: 72,
            bio: 'Pioneer in data-driven intelligence and narrative analytics.' } },

  { id: 'person:charlotte', type: 'person', position: { x: 80, y: 120 },
    data: { name: 'Charlotte Lawrence', role: 'MD, Head of Direct Equity', company: 'British Business Bank',
            archetype: 'CAPITAL', score: 75,
            bio: 'Driving capital allocation into UK innovation and growth companies.' } },

  { id: 'company:pqshield', type: 'company', position: { x: 300, y: 380 },
    data: { name: 'PQShield', sector: 'Cybersecurity / Quantum',
            description: 'Post-quantum cryptography protecting future digital systems.' } },

  { id: 'company:quid', type: 'company', position: { x: 620, y: 380 },
    data: { name: 'Quid', sector: 'AI / Data Intelligence',
            description: 'Transforms complex data into strategic insights.' } },

  { id: 'company:bbb', type: 'company', position: { x: 80, y: 380 },
    data: { name: 'British Business Bank', sector: 'Capital / Investment',
            description: 'Supports access to finance for UK businesses.' } },
]

export const EVENT_EDGES: Edge[] = [
  { id: 'e1', source: 'person:ali', target: 'company:pqshield', type: 'ipm', label: 'Leads', data: { strength: 'Critical' } },
  { id: 'e2', source: 'person:bob', target: 'company:quid', type: 'ipm', label: 'Leads', data: { strength: 'Critical' } },
  { id: 'e3', source: 'person:charlotte', target: 'company:bbb', type: 'ipm', label: 'Allocates Capital', data: { strength: 'High' } },
]
