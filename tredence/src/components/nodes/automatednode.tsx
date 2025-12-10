import React from 'react';
import { WorkflowNodeData } from '../../types/workflow';
import BaseNode from './BaseNode';

export default function AutomatedNode({ data }: { data: WorkflowNodeData }) {
  return <BaseNode data={data} />;
}
