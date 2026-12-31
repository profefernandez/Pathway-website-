import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ChoiceChallenge } from '../src/features/challenges/ChoiceChallenge'
import { arcadeScenarios, quizQuestions } from '../src/content/challenges'

describe.each(['quiz', 'arcade'] as const)('%s interaction', (mode) => {
  const questions = mode === 'quiz' ? quizQuestions : arcadeScenarios
  it('scores each answer only once, explains answers, completes, and restarts', async () => {
    const user = userEvent.setup()
    render(<ChoiceChallenge mode={mode} />)
    for (let i = 0; i < questions.length; i++) {
      const question = questions[i]
      const choices = within(screen.getByRole('group', { name: 'Answer choices' }))
      const answerIndex = i === 0 ? (question.correct + 1) % question.options.length : question.correct
      await user.click(choices.getByRole('button', { name: new RegExp(question.options[answerIndex].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }))
      expect(screen.getByRole('status')).toHaveTextContent(question.explanation)
      expect(choices.getAllByRole('button').every((button) => button.hasAttribute('disabled'))).toBe(true)
      expect(screen.getByText(`Score: ${Math.max(0, i)} / ${questions.length}`)).toBeInTheDocument()
      await user.click(screen.getByRole('button', { name: i === questions.length - 1 ? 'See my score' : mode === 'quiz' ? 'Next question' : 'Next round' }))
    }
    expect(screen.getByText(`Score: ${questions.length - 1} / ${questions.length}`)).toBeInTheDocument()
    await user.click(screen.getByText('Review the explanations'))
    expect(screen.getByText(questions[0].explanation)).toBeVisible()
    await user.click(screen.getByRole('button', { name: mode === 'quiz' ? 'Restart quiz' : 'Play again' }))
    expect(screen.getByText(questions[0].prompt)).toBeVisible()
    expect(screen.getByText(`Score: 0 / ${questions.length}`)).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('supports keyboard answers and clears progress on mid-session restart', async () => {
    const user = userEvent.setup()
    render(<ChoiceChallenge mode={mode} />)
    const first = within(screen.getByRole('group', { name: 'Answer choices' })).getAllByRole('button')[0]
    first.focus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('status')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: mode === 'quiz' ? 'Restart quiz' : 'Restart game' }))
    expect(first).toBeEnabled()
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '0')
  })
})
