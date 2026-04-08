import { useState } from 'react'
import QuizQuestion from '../components/QuizQuestion'
import { navigateTo } from '../utils/router'

function QuizPage({ module }) {
  const [answers, setAnswers] = useState({})
  const [message, setMessage] = useState('')
  const [score, setScore] = useState(null)

  const handleSelect = (questionId, value) => {
    setAnswers((current) => ({ ...current, [questionId]: value }))
    setMessage('')
  }

  const submitQuiz = () => {
    if (Object.keys(answers).length !== module.quiz.length) {
      setMessage('Please answer every question before submitting the quiz.')
      setScore(null)
      return
    }

    const finalScore = module.quiz.reduce((total, question) => {
      return total + (answers[question.id] === question.answer ? 1 : 0)
    }, 0)

    setScore(finalScore)
    setMessage('')
  }

  const resetQuiz = () => {
    setAnswers({})
    setMessage('')
    setScore(null)
  }

  return (
    <main className="page-shell">
      <section className="hero-card compact">
        <p className="eyebrow">{module.title} Quiz</p>
        <h1>Check your understanding with an interactive React quiz.</h1>
        <p className="hero-copy">
          Answer all questions, submit your responses, and review your score instantly.
        </p>
      </section>

      <section className="panel-card">
        <div className="quiz-stack">
          {module.quiz.map((question) => (
            <QuizQuestion
              key={question.id}
              question={question}
              value={answers[question.id] || ''}
              onSelect={handleSelect}
            />
          ))}
        </div>

        <div className="button-row">
          <button type="button" className="primary-btn" onClick={submitQuiz}>
            Submit Quiz
          </button>
          <button type="button" className="secondary-btn" onClick={resetQuiz}>
            Reset
          </button>
          <button type="button" className="ghost-btn" onClick={() => navigateTo('/feedback')}>
            Go to Feedback
          </button>
        </div>

        {message ? <p className="message error">{message}</p> : null}
        {score !== null ? (
          <div className="result-card">
            <h2>{score >= Math.ceil(module.quiz.length * 0.6) ? 'Great work' : 'Keep practicing'}</h2>
            <p>
              You scored {score} out of {module.quiz.length}.
            </p>
          </div>
        ) : null}
      </section>
    </main>
  )
}

export default QuizPage
