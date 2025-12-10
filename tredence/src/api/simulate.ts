import { SimulationResult, WorkflowGraph, WorkflowNodeData } from '../types/workflow';

export async function simulateWorkflow(graph: WorkflowGraph): Promise<SimulationResult> {
  // mock POST /simulate
  await new Promise(r => setTimeout(r, 300));

  const errors: string[] = [];
  const { nodes, edges } = graph;

  const startNodes = nodes.filter(n => n.data.kind === 'start');
  const endNodes = nodes.filter(n => n.data.kind === 'end');

  if (startNodes.length !== 1) {
    errors.push('Workflow must contain exactly one Start node.');
  }
  if (endNodes.length < 1) {
    errors.push('Workflow must contain at least one End node.');
  }

  // simple cycle detection
  const adj: Record<string, string[]> = {};
  edges.forEach(e => {
    if (!e.source || !e.target) return;
    adj[e.source] = adj[e.source] || [];
    adj[e.source].push(e.target);
  });

  const visiting = new Set<string>();
  const visited = new Set<string>();

  function dfs(nodeId: string): boolean {
    if (visiting.has(nodeId)) return true;
    if (visited.has(nodeId)) return false;
    visiting.add(nodeId);
    for (const next of adj[nodeId] || []) {
      if (dfs(next)) return true;
    }
    visiting.delete(nodeId);
    visited.add(nodeId);
    return false;
  }

  const hasCycle = nodes.some(n => dfs(n.id));
  if (hasCycle) errors.push('Workflow contains a cycle.');

  if (errors.length) {
    return { ok: false, errors, log: [] };
  }

  // simple "step-by-step" execution log (topological-ish by following edges from start)
  const start = startNodes[0];
  const log: string[] = [];
  const nodeById = new Map(nodes.map(n => [n.id, n]));

  function describeNode(data: WorkflowNodeData): string {
    switch (data.kind) {
      case 'start':
        return `Start: ${data.label}`;
      case 'task':
        return `Task: ${data.label} (Assignee: ${data.assignee || 'N/A'})`;
      case 'approval':
        return `Approval: ${data.label} (Role: ${data.approverRole})`;
      case 'automated':
        return `Automated: ${data.label} (${data.actionId || 'no action selected'})`;
      case 'end':
        return `End: ${data.label} (Summary: ${data.summaryFlag ? 'Yes' : 'No'})`;
    }
  }

  let frontier = [start.id];
  const seen = new Set<string>();

  while (frontier.length) {
    const current = frontier.shift()!;
    if (seen.has(current)) continue;
    seen.add(current);
    const node = nodeById.get(current);
    if (!node) continue;
    log.push(describeNode(node.data));

    const outgoing = edges.filter(e => e.source === current).map(e => e.target);
    frontier.push(...outgoing);
  }

  return { ok: true, errors: [], log };
}
