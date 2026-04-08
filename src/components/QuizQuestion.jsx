function QuizQuestion({ question, value, onSelect }) {
  return (
    <article className="quiz-card">
      <h3>{question.prompt}</h3>
      <div className="option-grid">
        {question.options.map((option) => (
          <label key={option} className={value === option ? 'option-pill selected' : 'option-pill'}>
            <input
              type="radio"
              name={question.id}
              value={option}
              checked={value === option}
              onChange={(event) => onSelect(question.id, event.target.value)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </article>
  )
}

export default QuizQuestion
