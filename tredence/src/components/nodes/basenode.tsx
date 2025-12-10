import React from 'react';
import { Handle, Position } from 'reactflow';
import { WorkflowNodeData } from '../../types/workflow';
import './nodeStyles.css';

interface Props {
  data: WorkflowNodeData;
  hasSource?: boolean;
  hasTarget?: boolean;
}

const BaseNode: React.FC<Props> = ({ data, hasSource = true, hasTarget = true }) => {
  return (
    <div className={`wf-node wf-node-${data.kind}`}>
      {hasTarget && <Handle type="target" position={Position.Top} />}
      <div className="wf-node-header">
        <span className="wf-node-kind">{data.kind.toUpperCase()}</span>
      </div>
      <div className="wf-node-label">{data.label}</div>
      {hasSource && <Handle type="source" position={Position.Bottom} />}
    </div>
  );
};

export default BaseNode;
