import React, { useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  NodeTypes,
  ReactFlowInstance,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflow, createNode } from '../hooks/useWorkflow';
import { NodeKind } from '../types/workflow';
import StartNode from './nodes/StartNode';
import TaskNode from './nodes/TaskNode';
import ApprovalNode from './nodes/ApprovalNode';
import AutomatedNode from './nodes/AutomatedNode';
import EndNode from './nodes/EndNode';

const nodeTypes: NodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};

interface Props {
  onWorkflowChange: (nodes: any[], edges: any[]) => void;
  onNodeSelected: (id: string | null) => void;
}

export default function Canvas({ onWorkflowChange, onNodeSelected }: Props) {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    selectNode,
  } = useWorkflow();

  const onInit = (instance: ReactFlowInstance) => {
    // expose full graph to parent whenever something changes
  };

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const bounds = (event.target as HTMLDivElement).getBoundingClientRect();
      const kind = event.dataTransfer.getData('application/reactflow') as NodeKind;
      if (!kind) return;

      const position = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      };

      addNode(kind, position);
    },
    [addNode],
  );

  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  };

  const handleSelectionChange = (elements: { nodes: any[] }) => {
    const id = elements.nodes[0]?.id ?? null;
    selectNode(id);
    onNodeSelected(id);
  };

  React.useEffect(() => {
    onWorkflowChange(nodes, edges);
  }, [nodes, edges, onWorkflowChange]);

  return (
    <div className="canvas" onDrop={handleDrop} onDragOver={onDragOver}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onSelectionChange={handleSelectionChange}
        fitView
      >
        <Background gap={18} size={1} />
        <MiniMap />
        <Controls />
      </ReactFlow>
    </div>
  );
}
