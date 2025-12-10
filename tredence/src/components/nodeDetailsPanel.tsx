import React, { useEffect, useState } from 'react';
import {
  WorkflowNode,
  WorkflowNodeData,
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
  AutomationDefinition,
} from '../types/workflow';
import { getAutomations } from '../api/automations';

interface Props {
  node: WorkflowNode | null;
  updateNodeData: (id: string, updater: (data: WorkflowNodeData) => WorkflowNodeData) => void;
  onDeleteNode: () => void;
}

export default function NodeDetailsPanel({ node, updateNodeData, onDeleteNode }: Props) {
  const [automations, setAutomations] = useState<AutomationDefinition[]>([]);

  useEffect(() => {
    getAutomations().then(setAutomations);
  }, []);

  if (!node) {
    return (
      <aside className="details-panel">
        <h3>No node selected</h3>
        <p>Select a node to edit its configuration.</p>
      </aside>
    );
  }

  const data = node.data;

  const update = (updater: (d: any) => any) => {
    updateNodeData(node.id, updater);
  };

  const header = (
    <header className="details-header">
      <h3>{data.kind.toUpperCase()} Settings</h3>
      <button className="btn-danger" onClick={onDeleteNode}>
        Delete node
      </button>
    </header>
  );

  const commonTitle = (
    <div className="field">
      <label>Title</label>
      <input
        value={data.label}
        onChange={e => update(d => ({ ...d, label: e.target.value }))}
      />
    </div>
  );

  switch (data.kind) {
    case 'start': {
      const d = data as StartNodeData;
      return (
        <aside className="details-panel">
          {header}
          {commonTitle}
          <h4>Metadata</h4>
          {d.metadata.map((kv, idx) => (
            <div className="kv-row" key={idx}>
              <input
                placeholder="key"
                value{kV => kv.key}
                onChange={e =>
                  update((curr: StartNodeData) => {
                    const meta = [...curr.metadata];
                    meta[idx] = { ...meta[idx], key: e.target.value };
                    return { ...curr, metadata: meta };
                  })
                }
              />
              <input
                placeholder="value"
                value={kv.value}
                onChange={e =>
                  update((curr: StartNodeData) => {
                    const meta = [...curr.metadata];
                    meta[idx] = { ...meta[idx], value: e.target.value };
                    return { ...curr, metadata: meta };
                  })
                }
              />
            </div>
          ))}
          <button
            onClick={() =>
              update((curr: StartNodeData) => ({
                ...curr,
                metadata: [...curr.metadata, { key: '', value: '' }],
              }))
            }
          >
            + Add metadata
          </button>
        </aside>
      );
    }
    case 'task': {
      const d = data as TaskNodeData;
      return (
        <aside className="details-panel">
          {header}
          {commonTitle}
          <div className="field">
            <label>Description</label>
            <textarea
              value={d.description}
              onChange={e =>
                update((curr: TaskNodeData) => ({ ...curr, description: e.target.value }))
              }
            />
          </div>
          <div className="field">
            <label>Assignee</label>
            <input
              value={d.assignee}
              onChange={e =>
                update((curr: TaskNodeData) => ({ ...curr, assignee: e.target.value }))
              }
            />
          </div>
          <div className="field">
            <label>Due date</label>
            <input
              type="date"
              value={d.dueDate || ''}
              onChange={e =>
                update((curr: TaskNodeData) => ({ ...curr, dueDate: e.target.value }))
              }
            />
          </div>
          <h4>Custom fields</h4>
          {d.customFields.map((cf, idx) => (
            <div className="kv-row" key={idx}>
              <input
                placeholder="key"
                value={cf.key}
                onChange={e =>
                  update((curr: TaskNodeData) => {
                    const list = [...curr.customFields];
                    list[idx] = { ...list[idx], key: e.target.value };
                    return { ...curr, customFields: list };
                  })
                }
              />
              <input
                placeholder="value"
                value={cf.value}
                onChange={e =>
                  update((curr: TaskNodeData) => {
                    const list = [...curr.customFields];
                    list[idx] = { ...list[idx], value: e.target.value };
                    return { ...curr, customFields: list };
                  })
                }
              />
            </div>
          ))}
          <button
            onClick={() =>
              update((curr: TaskNodeData) => ({
                ...curr,
                customFields: [...curr.customFields, { key: '', value: '' }],
              }))
            }
          >
            + Add field
          </button>
        </aside>
      );
    }
    case 'approval': {
      const d = data as ApprovalNodeData;
      return (
        <aside className="details-panel">
          {header}
          {commonTitle}
          <div className="field">
            <label>Approver role</label>
            <input
              value={d.approverRole}
              onChange={e =>
                update((curr: ApprovalNodeData) => ({ ...curr, approverRole: e.target.value }))
              }
            />
          </div>
          <div className="field">
            <label>Auto-approve threshold</label>
            <input
              type="number"
              value={d.autoApproveThreshold ?? 0}
              onChange={e =>
                update((curr: ApprovalNodeData) => ({
                  ...curr,
                  autoApproveThreshold: Number(e.target.value),
                }))
              }
            />
          </div>
        </aside>
      );
    }
    case 'automated': {
      const d = data as AutomatedNodeData;
      const selected = automations.find(a => a.id === d.actionId);

      return (
        <aside className="details-panel">
          {header}
          {commonTitle}
          <div className="field">
            <label>Action</label>
            <select
              value={d.actionId || ''}
              onChange={e =>
                update((curr: AutomatedNodeData) => ({
                  ...curr,
                  actionId: e.target.value || undefined,
                  params: {},
                }))
              }
            >
              <option value="">Select action</option>
              {automations.map(a => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>
          {selected && (
            <>
              <h4>Parameters</h4>
              {selected.params.map(paramKey => (
                <div className="field" key={paramKey}>
                  <label>{paramKey}</label>
                  <input
                    value={d.params[paramKey] || ''}
                    onChange={e =>
                      update((curr: AutomatedNodeData) => ({
                        ...curr,
                        params: { ...curr.params, [paramKey]: e.target.value },
                      }))
                    }
                  />
                </div>
              ))}
            </>
          )}
        </aside>
      );
    }
    case 'end': {
      const d = data as EndNodeData;
      return (
        <aside className="details-panel">
          {header}
          {commonTitle}
          <div className="field">
            <label>End message</label>
            <textarea
              value={d.endMessage || ''}
              onChange={e =>
                update((curr: EndNodeData) => ({ ...curr, endMessage: e.target.value }))
              }
            />
          </div>
          <div className="field field-inline">
            <label>Show summary?</label>
            <input
              type="checkbox"
              checked={d.summaryFlag}
              onChange={e =>
                update((curr: EndNodeData) => ({ ...curr, summaryFlag: e.target.checked }))
              }
            />
          </div>
        </aside>
      );
    }
  }
}
