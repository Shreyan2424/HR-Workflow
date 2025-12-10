import React from 'react';
import { WorkflowNodeData } from '../../types/workflow';
import BaseNode from './BaseNode';

export default function EndNode({ data }: { data: WorkflowNodeData }) {
  return <BaseNode data={data} hasSource={false} />;
}
