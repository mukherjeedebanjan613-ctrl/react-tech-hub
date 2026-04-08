import { modules } from '../data/modules'
import { navigateTo } from '../utils/router'
import { FEEDBACK_STORAGE_KEY } from '../utils/storage'

function ConfirmationPage() {
  const stored = sessionStorage.getItem(FEEDBACK_STORAGE_KEY)
  const feedback = stored ? JSON.parse(stored) : null
  const moduleTitle = feedback
    ? modules.find((item) => item.slug === feedback.module)?.title || feedback.module
    : ''

  return (
    <main className="page-shell">
      <section className="confirm-card">
        <div className="confirm-icon">✓</div>
        <h1>Feedback submitted successfully</h1>
        <p>Your feedback has been stored for this session.</p>

        {feedback ? (
          <div className="summary-grid">
            <div>
              <strong>Name:</strong> {feedback.name}
            </div>
            <div>
              <strong>Email:</strong> {feedback.email}
            </div>
            <div>
              <strong>Module:</strong> {moduleTitle}
            </div>
            <div>
              <strong>Course Type:</strong> {feedback.courseType}
            </div>
          </div>
        ) : (
          <p className="message error">No feedback record was found in this session.</p>
        )}

        <div className="button-row">
          <button type="button" className="primary-btn" onClick={() => navigateTo('/')}>
            Back Home
          </button>
          <button type="button" className="secondary-btn" onClick={() => navigateTo('/feedback')}>
            Submit Another Response
          </button>
        </div>
      </section>
    </main>
  )
}

export default ConfirmationPage
