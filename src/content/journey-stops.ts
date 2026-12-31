export const stops = [
  { id: 'welcome', name: 'The welcome garden', short: 'Welcome', category: 'A GOOD PLACE TO BEGIN', title: 'A little curiosity.\nA lot of possibility.', description: 'Welcome to 60 Watts of Clarity. Take a look around, follow your curiosity, and discover what AI could make possible for you.', color: '#b55b38', position: [0, 0, 5] },
  { id: 'cinema', name: 'The screening room', short: 'Cinema', category: 'TAKE A SEAT. SEE THE BIGGER PICTURE.', title: 'Good ideas deserve\na little screen time.', description: 'Step inside our screening room. A space for stories, new perspectives, and the ideas that move us forward.', color: '#666c97', position: [-5, 0, 1] },
  { id: 'lab', name: 'The AI playground', short: 'AI playground', category: 'LESS MYSTERY. MORE POSSIBILITY.', title: 'Meet your next\nthinking partner.', description: 'Explore four ways AI agents could help with everyday work. No technical background. Just bring your curiosity.', color: '#47756a', position: [-4, 0, -4] },
  { id: 'quiz', name: 'The clarity challenge', short: 'AI challenge', category: 'SMALL QUESTIONS. BRIGHTER UNDERSTANDING.', title: 'How well do you\nreally know AI?', description: 'A few thoughtful questions. A few useful insights. Find your footing in the world of artificial intelligence.', color: '#b58132', position: [1, 0, -5] },
  { id: 'arcade', name: 'The model arcade', short: 'Model arcade', category: 'A LITTLE PLAY GOES A LONG WAY.', title: 'Same question.\nDifferent personalities.', description: 'Step up to the arcade and match illustrative responses to fictional models. A playful look at how instructions shape an answer.', color: '#936c88', position: [6, 0, -2] },
  { id: 'services', name: 'The possibility studio', short: 'Services', category: 'FROM “WHAT IF” TO WHAT’S NEXT.', title: 'Make room for\na brighter way to work.', description: 'Explore possible ways to turn AI curiosity into practical, human-centered progress for your team.', color: '#527586', position: [6, 0, 3] },
  { id: 'booking', name: 'The conversation lounge', short: 'Partners & booking', category: 'EVERY GOOD IDEA STARTS SOMEWHERE.', title: 'Let’s see what\nwe can make possible.', description: 'Bring your questions, your ambitions, or that one process you wish worked better. The next step is a conversation.', color: '#78774e', position: [1, 0, 1] },
] as const

export type StopId = typeof stops[number]['id']
export function stopFromHash(hash: string): StopId {
  return stops.find((stop) => `#${stop.id}` === hash)?.id ?? 'welcome'
}
