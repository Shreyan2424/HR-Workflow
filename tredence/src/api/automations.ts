import { AutomationDefinition } from '../types/workflow';

const MOCK_AUTOMATIONS: AutomationDefinition[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
];

export async function getAutomations(): Promise<AutomationDefinition[]> {
  // mock GET /automations
  await new Promise(r => setTimeout(r, 200));
  return MOCK_AUTOMATIONS;
}
