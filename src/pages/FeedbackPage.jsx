import { useState } from 'react'
import { modules } from '../data/modules'
import { navigateTo } from '../utils/router'
import { FEEDBACK_STORAGE_KEY } from '../utils/storage'

function FeedbackPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    module: 'macbook',
    courseType: 'discipline',
    q1: '',
    q2: '',
    q3: '',
    comments: '',
    allowContact: false,
  })
  const [message, setMessage] = useState('')

  const ratings = ['Strongly Agree', 'Agree', 'Disagree', 'Strongly Disagree']
  const statements = [
    { id: 'q1', label: 'The learning module content was clear and useful.' },
    { id: 'q2', label: 'The quiz helped me revise the topic effectively.' },
    { id: 'q3', label: 'The app interface was easy to use.' },
  ]

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setMessage('')
  }

  const submitFeedback = (event) => {
    event.preventDefault()

    if (!form.name.trim() || !form.email.trim()) {
      setMessage('Please enter your name and email before submitting.')
      return
    }

    if (!form.q1 || !form.q2 || !form.q3) {
      setMessage('Please rate all statements in the feedback form.')
      return
    }

    sessionStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(form))
    navigateTo('/confirmation')
  }

  const resetFeedback = () => {
    setForm({
      name: '',
      email: '',
      module: 'macbook',
      courseType: 'discipline',
      q1: '',
      q2: '',
      q3: '',
      comments: '',
      allowContact: false,
    })
    setMessage('')
  }

  return (
    <main className="page-shell">
      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Feedback Form</p>
            <h1>Share your learning experience</h1>
          </div>
        </div>

        <form className="form-grid" onSubmit={submitFeedback}>
          <label>
            Full Name
            <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" />
          </label>

          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </label>

          <label>
            Module
            <select name="module" value={form.module} onChange={handleChange}>
              {modules.map((module) => (
                <option key={module.slug} value={module.slug}>
                  {module.title}
                </option>
              ))}
            </select>
          </label>

          <fieldset className="inline-group">
            <legend>Course Type</legend>
            <label>
              <input
                type="radio"
                name="courseType"
                value="discipline"
                checked={form.courseType === 'discipline'}
                onChange={handleChange}
              />
              Discipline
            </label>
            <label>
              <input
                type="radio"
                name="courseType"
                value="elective"
                checked={form.courseType === 'elective'}
                onChange={handleChange}
              />
              Elective
            </label>
          </fieldset>

          <div className="ratings-card full-width">
            <h2>Rate the statements</h2>
            {statements.map((statement) => (
              <div key={statement.id} className="rating-row">
                <p>{statement.label}</p>
                <div className="rating-options">
                  {ratings.map((rating) => (
                    <label key={rating}>
                      <input
                        type="radio"
                        name={statement.id}
                        value={rating}
                        checked={form[statement.id] === rating}
                        onChange={handleChange}
                      />
                      {rating}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <label className="full-width">
            Additional Comments
            <textarea
              name="comments"
              rows="5"
              value={form.comments}
              onChange={handleChange}
              placeholder="Write your suggestions here..."
            />
          </label>

          <label className="checkbox-line full-width">
            <input type="checkbox" name="allowContact" checked={form.allowContact} onChange={handleChange} />
            I am okay with being contacted about future improvements.
          </label>

          {message ? <p className="message error full-width">{message}</p> : null}

          <div className="button-row full-width">
            <button type="submit" className="primary-btn">
              Submit Feedback
            </button>
            <button type="button" className="secondary-btn" onClick={resetFeedback}>
              Reset Form
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default FeedbackPage
