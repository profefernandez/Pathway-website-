export interface Question {
  id: string
  prompt: string
  sample?: string
  options: string[]
  correct: number
  explanation: string
}

export const quizQuestions: Question[] = [
  { id: 'verify', prompt: 'An AI assistant gives you a confident answer. What’s the best next step?', options: ['Trust it if it sounds professional', 'Verify important claims against reliable sources', 'Ask it to sound more confident'], correct: 1, explanation: 'Fluent language is not evidence of accuracy. AI can generate plausible but incorrect information, so verify consequential claims.' },
  { id: 'privacy', prompt: 'What should you do before putting customer data into an AI tool?', options: ['Remove the customer’s first name only', 'Paste it in; AI tools are always private', 'Check consent, company policy, and the tool’s data handling'], correct: 2, explanation: 'Sensitive information needs appropriate authorization and safeguards. Minimize data and check retention, access, and processing policies first.' },
  { id: 'prompt', prompt: 'Which instruction is most likely to produce a useful first draft?', options: ['Summarize this public report in five bullets for a nontechnical audience', 'Do something smart', 'Tell me everything'], correct: 0, explanation: 'Context, a clear task, an audience, and an output format help guide a useful response. They do not guarantee correctness.' },
  { id: 'oversight', prompt: 'Where does human judgment belong in an AI-assisted workflow?', options: ['Only when the system stops working', 'Nowhere once it is automated', 'At appropriate review points, especially for consequential decisions'], correct: 2, explanation: 'Human oversight, evaluation, and clear accountability matter throughout an AI system’s lifecycle, not just when errors are obvious.' },
]

export const fictionalModels = ['Compass — practical planner', 'Prism — creative storyteller', 'Ledger — structured analyst']

export const arcadeScenarios: Question[] = [
  { id: 'planner', prompt: 'Which fictional model was instructed to turn a goal into practical steps?', sample: 'Start small: choose one repetitive task. Map its inputs. Try a low-risk prototype. Review the result with your team before expanding.', options: fictionalModels, correct: 0, explanation: 'Compass is our fictional practical planner. This sample was written to illustrate step-by-step instructions, not to fingerprint a real model.' },
  { id: 'story', prompt: 'Which fictional model was given a storytelling instruction?', sample: 'Imagine your inbox as a garden. Each morning, a quiet helper clears the weeds, leaving only the conversations that deserve your attention.', options: fictionalModels, correct: 1, explanation: 'Prism is our fictional storyteller. Metaphors reflect the illustrative instruction here; many real models can write in this style.' },
  { id: 'analysis', prompt: 'Which fictional model was asked to organize trade-offs?', sample: 'Option A: faster setup, less flexibility. Option B: longer setup, more control. Compare privacy, maintenance, and integration costs before choosing.', options: fictionalModels, correct: 2, explanation: 'Ledger is our fictional analyst. Structured comparisons are a prompting choice, not a reliable way to identify a real model.' },
]
