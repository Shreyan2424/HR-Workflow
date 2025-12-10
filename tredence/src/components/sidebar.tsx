import React from 'react';
import { NodeKind } from '../types/workflow';
import './sidebar.css';

const nodeTypes: { kind: NodeKind; label: string }[] = [
  { kind: 'start', label: 'Start Node' },
  { kind: 'task', label: 'Task Node' },
  { kind: 'approval', label: 'Approval Node' },
  { kind: 'automated', label: 'Automated Step' },
  { kind: 'end', label: 'End Node' },
];

export default function Sidebar() {
  const onDragStart = (event: React.DragEvent, kind: NodeKind) => {
    event.dataTransfer.setData('application/reactflow', kind);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="sidebar">
      <h3>Nodes</h3>
      {nodeTypes.map(n => (
        <div
          key={n.kind}
          className={`sidebar-item sidebar-${n.kind}`}
          onDragStart={e => onDragStart(e, n.kind)}
          draggable
        >
          {n.label}
        </div>
      ))}
      <p className="sidebar-hint">Drag a node into the canvas</p>
    </aside>
  );
}
