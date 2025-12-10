# HR Workflow Designer (React + React Flow)

A mini HR workflow designer that lets an admin visually build onboarding / approval flows and test them in a sandbox.

## Tech

- Vite + React + TypeScript
- React Flow for graph canvas
- Local mock API layer for:
  - `GET /automations`
  - `POST /simulate` (returns validation + execution log)

## Features

- Drag and drop nodes (Start, Task, Approval, Automated Step, End) from sidebar onto canvas
- Connect nodes via edges, delete nodes/edges
- Node configuration panel with type-specific dynamic forms
- Mock action picker for automated steps, with dynamic parameters
- Workflow sandbox:
  - Serializes workflow graph (nodes + edges)
  - Runs structural validation (start/end, cycles)
  - Returns step-by-step execution log

## Running locally

```bash
npm install
npm run dev
