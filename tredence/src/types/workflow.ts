import { Node, Edge } from 'reactflow';

export type NodeKind = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface BaseNodeData {
  kind: NodeKind;
  label: string;
}

export interface StartNodeData extends BaseNodeData {
  kind: 'start';
  metadata: { key: string; value: string }[];
}

export interface TaskNodeData extends BaseNodeData {
  kind: 'task';
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields: { key: string; value: string }[];
}

export interface ApprovalNodeData extends BaseNodeData {
  kind: 'approval';
  approverRole: string;
  autoApproveThreshold?: number;
}

export interface AutomatedNodeData extends BaseNodeData {
  kind: 'automated';
  actionId?: string;
  params: Record<string, string>;
}

export interface EndNodeData extends BaseNodeData {
  kind: 'end';
  endMessage?: string;
  summaryFlag: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;

export type WorkflowNode = Node<WorkflowNodeData>;
export type WorkflowEdge = Edge;

export interface AutomationDefinition {
  id: string;
  label: string;
  params: string[];
}

export interface WorkflowGraph {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export interface SimulationResult {
  ok: boolean;
  errors: string[];
  log: string[];
}
