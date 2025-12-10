import React from 'react';
import Canvas from './components/Canvas';
import Layout from './components/Layout';
import NodeDetailsPanel from './components/NodeDetailsPanel';
import TestPanel from './components/TestPanel';
import { WorkflowGraph, WorkflowNodeData, WorkflowNode } from './types/workflow';
import './styles.css';

function App() {
  const [graph, setGraph] = React.useState<WorkflowGraph>({ nodes: [], edges: [] });
  const [selectedNode, setSelectedNode] = React.useState<WorkflowNode | null>(null);

  const handleWorkflowChange = React.useCallback((nodes: any[], edges: any[]) => {
    setGraph({ nodes, edges });
    if (selectedNode) {
      const fresh = nodes.find(n => n.id === selectedNode.id);
      setSelectedNode(fresh || null);
    }
  }, [selectedNode]);

  const handleNodeSelected = (id: string | null) => {
    if (!id) {
      setSelectedNode(null);
      return;
    }
    const node = graph.nodes.find(n => n.id === id) || null;
    setSelectedNode(node);
  };

  const updateNodeData = (id: string, updater: (d: WorkflowNodeData) => WorkflowNodeData) => {
    setGraph(prev => {
      const nodes = prev.nodes.map(n =>
        n.id === id ? { ...n, data: updater(n.data) } : n,
      );
      const updated = nodes.find(n => n.id === id) || null;
      setSelectedNode(updated);
      return { ...prev, nodes };
    });
  };

  const deleteSelectedNode = () => {
    if (!selectedNode) return;
    setGraph(prev => ({
      nodes: prev.nodes.filter(n => n.id !== selectedNode.id),
      edges: prev.edges.filter(
        e => e.source !== selectedNode.id && e.target !== selectedNode.id,
      ),
    }));
    setSelectedNode(null);
  };

  return (
    <Layout
      canvas={
        <Canvas
          onWorkflowChange={handleWorkflowChange}
          onNodeSelected={handleNodeSelected}
        />
      }
      rightPanel={
        <div className="panels">
          <NodeDetailsPanel
            node={selectedNode}
            updateNodeData={updateNodeData}
            onDeleteNode={deleteSelectedNode}
          />
          <TestPanel graph={graph} />
        </div>
      }
    />
  );
}

export default App;
