import React, { useState } from 'react';
import { WorkflowGraph, SimulationResult } from '../types/workflow';
import { simulateWorkflow } from '../api/simulate';

interface Props {
  graph: WorkflowGraph;
}

export default function TestPanel({ graph }: Props) {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRun = async () => {
    setLoading(true);
    const res = await simulateWorkflow(graph);
    setResult(res);
    setLoading(false);
  };

  return (
    <section className="test-panel">
      <header className="test-header">
        <h3>Workflow Sandbox</h3>
        <button onClick={handleRun} disabled={loading}>
          {loading ? 'Running…' : 'Run Simulation'}
        </button>
      </header>
      <p className="test-subtitle">
        Runs structural validation (start/end, cycles) and shows a mock execution log.
      </p>

      {result && !result.ok && (
        <div className="test-errors">
          <h4>Validation Errors</h4>
          <ul>
            {result.errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {result && result.ok && (
        <div className="test-log">
          <h4>Execution log</h4>
          <ol>
            {result.log.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ol>
        </div>
      )}

      <details className="test-json">
        <summary>Raw workflow JSON</summary>
        <pre>{JSON.stringify(graph, null, 2)}</pre>
      </details>
    </section>
  );
}
