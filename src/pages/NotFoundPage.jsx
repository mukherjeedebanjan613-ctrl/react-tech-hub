import { navigateTo } from '../utils/router'

function NotFoundPage() {
  return (
    <main className="page-shell">
      <section className="panel-card">
        <h1>Page not found</h1>
        <p>This route does not exist in the mini project.</p>
        <button type="button" className="primary-btn" onClick={() => navigateTo('/')}>
          Back Home
        </button>
      </section>
    </main>
  )
}

export default NotFoundPage
