export const agents = [
  { id: 'support', name: 'Customer support', description: 'A calmer first response.', prompt: 'How could an agent help with a delayed order?', response: 'Predetermined demo: A support assistant could acknowledge the delay, look up an order in an authorized system, summarize the status, and escalate exceptions to a person. This demo has not accessed any orders or customer records.' },
  { id: 'research', name: 'Research assistance', description: 'A clearer starting point.', prompt: 'Help me plan research into a new market.', response: 'Predetermined demo: A research assistant could turn a broad question into a research plan, collect approved sources, and organize findings with citations for human verification. No research or browsing has been performed here.' },
  { id: 'workflow', name: 'Workflow automation', description: 'Less busywork. More headspace.', prompt: 'How could we simplify weekly reporting?', response: 'Predetermined demo: A workflow assistant could gather authorized inputs, flag missing data, and prepare a draft weekly summary for review. This example has not connected to your tools or automated any work.' },
  { id: 'knowledge', name: 'Internal knowledge', description: 'The right information, closer.', prompt: 'How could an agent help a new team member?', response: 'Predetermined demo: An internal knowledge assistant could retrieve approved onboarding guidance, cite its source documents, and direct unresolved questions to an owner. No private documents were searched in this demo.' },
] as const

export type AgentId = typeof agents[number]['id']
export interface AgentRequest { agentId: AgentId; prompt: string; signal: AbortSignal; simulateFailure?: boolean }
export interface AgentResponse { text: string; mode: 'demo' | 'live' }
export interface AgentAdapter { mode: 'demo' | 'live'; run: (request: AgentRequest) => Promise<AgentResponse> }

export const demoAgent: AgentAdapter = {
  mode: 'demo',
  async run({ agentId, prompt, signal, simulateFailure }) {
    const agent = agents.find((item) => item.id === agentId)
    if (!agent || !prompt.trim() || prompt.length > 600) throw new Error('Choose an agent and enter between 1 and 600 characters.')
    await new Promise<void>((resolve, reject) => {
      if (signal.aborted) { reject(new DOMException('Request cancelled', 'AbortError')); return }
      const onAbort = () => { clearTimeout(timer); reject(new DOMException('Request cancelled', 'AbortError')) }
      const timer = setTimeout(() => { signal.removeEventListener('abort', onAbort); resolve() }, 650)
      signal.addEventListener('abort', onAbort, { once: true })
    })
    if (simulateFailure) throw new Error('Simulated demo error. No request was sent. Turn off “Simulate an error” and try again.')
    return { text: agent.response, mode: 'demo' }
  },
}
