import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Lightbulb, RotateCcw, Trophy } from 'lucide-react'
import { arcadeScenarios, quizQuestions } from '../../content/challenges'

export function ChoiceChallenge({ mode }: { mode: 'quiz' | 'arcade' }) {
  const arcade = mode === 'arcade'
  const questions = arcade ? arcadeScenarios : quizQuestions
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const titleRef = useRef<HTMLHeadingElement>(null)
  const previous = useRef(index)
  useEffect(() => { if (previous.current !== index) titleRef.current?.focus({ preventScroll: true }); previous.current = index }, [index])
  const score = answers.filter((answer, i) => questions[i].correct === answer).length
  const complete = index === questions.length
  const question = questions[index]
  const selected = answers[index]
  const answered = selected !== undefined
  function restart() { setAnswers([]); setIndex(0) }
  return <div className={arcade ? 'challenge-feature arcade-feature' : 'challenge-feature'}>
    <div className="feature-heading"><span className="eyebrow">{arcade ? 'INSERT CURIOSITY. PRESS PLAY.' : 'THE CLARITY CHALLENGE'}</span><h2>{arcade ? 'Which LLM is this?' : 'A little knowledge goes a long way.'}</h2><p>{arcade ? 'Illustrative scenarios with fictional models, not real model outputs. Writing style cannot reliably identify an LLM; prompts and settings can change it.' : 'Four questions to sharpen your AI instincts. Educational only—not a formal assessment or certification.'}</p></div>
    <div className="challenge-card">
      <div className="challenge-topline"><span>{arcade ? '✳ CLARITY ARCADE' : 'YOUR MOMENT OF CLARITY'}</span><span aria-live="polite">Score: {score} / {questions.length}</span></div>
      <progress value={answers.length} max={questions.length} aria-label={`${arcade ? 'Arcade' : 'Quiz'} progress`} />
      {complete ? <div className="challenge-result"><Trophy size={36} strokeWidth={1.2} aria-hidden="true" /><h3 ref={titleRef} tabIndex={-1}>A little clearer. A little brighter.</h3><p className="result-score">{score} <span>/ {questions.length}</span></p><p>{arcade ? 'You’ve explored three fictional model personalities. Real models can produce all of these styles.' : 'Keep asking questions, checking sources, and putting people at the center. This score is for learning, not certification.'}</p><details className="answer-review"><summary>Review the explanations</summary>{questions.map((item, i) => <div key={item.id}><strong>{answers[i] === item.correct ? 'Correct' : 'Keep exploring'}: {item.prompt}</strong><p>{item.explanation}</p></div>)}</details><button className="button button-rust" onClick={restart}><RotateCcw size={15} aria-hidden="true" />{arcade ? 'Play again' : 'Restart quiz'}</button></div> : <div className="challenge-body">
        <span className="question-count">{arcade ? 'ROUND' : 'QUESTION'} {String(index + 1).padStart(2, '0')} OF {String(questions.length).padStart(2, '0')}</span>
        <h3 ref={titleRef} tabIndex={-1}>{question.prompt}</h3>
        {question.sample && <blockquote><span className="eyebrow">ILLUSTRATIVE RESPONSE · WRITTEN FOR THIS DEMO</span><p>“{question.sample}”</p></blockquote>}
        <div className="answer-options" role="group" aria-label="Answer choices">{question.options.map((option, i) => <button key={option} disabled={answered} className={answered ? i === question.correct ? 'correct' : i === selected ? 'incorrect' : '' : ''} onClick={() => setAnswers((previousAnswers) => previousAnswers.length === index ? [...previousAnswers, i] : previousAnswers)}><span className="answer-letter">{String.fromCharCode(65 + i)}</span><span>{option}</span>{answered && i === question.correct && <Check size={17} aria-label="Correct answer" />}</button>)}</div>
        {answered && <div className="answer-feedback" role="status"><Lightbulb size={20} aria-hidden="true" /><div><strong>{selected === question.correct ? 'That’s a bright answer.' : 'A useful learning moment.'}</strong><p>{question.explanation}</p><button className="button button-dark" onClick={() => setIndex(index + 1)}>{index === questions.length - 1 ? 'See my score' : arcade ? 'Next round' : 'Next question'}<ArrowRight size={14} aria-hidden="true" /></button></div></div>}
        <button className="restart-link" onClick={restart}><RotateCcw size={12} aria-hidden="true" />{arcade ? 'Restart game' : 'Restart quiz'}</button>
      </div>}
    </div>
  </div>
}
