import { useCallback, useState } from 'react';
import {
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
} from 'reactflow';
import { WorkflowNodeData, WorkflowNode, WorkflowEdge, NodeKind } from '../types/workflow';

let idCounter = 1;
const nextId = () => String(idCounter++);

export function createNode(kind: NodeKind, position = { x: 0, y: 0 }): WorkflowNode {
  const base = {
    id: nextId(),
    type: kind,
    position,
  };

  const defaultLabel = kind.charAt(0).toUpperCase() + kind.slice(1) + ' Node';

  const dataByKind: Record<NodeKind, WorkflowNodeData> = {
    start: { kind: 'start', label: 'Start', metadata: [] },
    task: {
      kind: 'task',
      label: defaultLabel,
      description: '',
      assignee: '',
      dueDate: '',
      customFields: [],
    },
    approval: {
      kind: 'approval',
      label: defaultLabel,
      approverRole: 'Manager',
      autoApproveThreshold: 0,
    },
    automated: {
      kind: 'automated',
      label: defaultLabel,
      actionId: undefined,
      params: {},
    },
    end: { kind: 'end', label: 'End', endMessage: '', summaryFlag: false },
  };

  return { ...base, data: dataByKind[kind] };
}

export function useWorkflow() {
  const [nodes, setNodes, onNodesChange] = useNodesState<WorkflowNodeData>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges(eds => addEdge(connection as Edge, eds));
    },
    [setEdges],
  );

  const addNode = useCallback(
    (kind: NodeKind, position: { x: number; y: number }) => {
      setNodes(nds => nds.concat(createNode(kind, position)));
    },
    [setNodes],
  );

  const selectNode = useCallback((nodeId: string | null) => {
    setSelectedNodeId(nodeId);
  }, []);

  const updateNodeData = useCallback(
    (id: string, updater: (data: WorkflowNodeData) => WorkflowNodeData) => {
      setNodes(nds =>
        nds.map(n => (n.id === id ? { ...n, data: updater(n.data) } : n)),
      );
    },
    [setNodes],
  );

  const deleteSelectedNode = useCallback(() => {
    if (!selectedNodeId) return;
    setEdges(eds => eds.filter(e => e.source !== selectedNodeId && e.target !== selectedNodeId));
    setNodes(nds => nds.filter(n => n.id !== selectedNodeId));
    setSelectedNodeId(null);
  }, [selectedNodeId, setNodes, setEdges]);

  const selectedNode: WorkflowNode | undefined = nodes.find(n => n.id === selectedNodeId);

  return {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    selectedNode,
    selectNode,
    updateNodeData,
    deleteSelectedNode,
  };
}
