import CategoryCard from '../components/CategoryCard'
import { modules } from '../data/modules'
import { navigateTo } from '../utils/router'

function HomePage() {
  const highlights = [
    'Explore structured learning content for MacBook, smartphone, and printer topics.',
    'Take interactive quizzes to test your understanding after each module.',
    'Login or register with the demo account flow before accessing protected pages.',
    'Submit feedback about the learning modules and overall experience.',
  ]

  return (
    <main className="page-shell">
      <section className="hero-card">
        <p className="eyebrow">Tech Product Hub</p>
        <h1>Learn, compare, quiz, and share feedback in one place.</h1>
        <p className="hero-copy">
          Explore MacBook, smartphone, and printer learning modules with guided content,
          interactive quizzes, and a feedback system designed for your mini project.
        </p>
        <div className="button-row">
          <button type="button" className="primary-btn" onClick={() => navigateTo('/learn/macbook')}>
            Start Learning
          </button>
          <button type="button" className="secondary-btn" onClick={() => navigateTo('/feedback')}>
            Open Feedback
          </button>
        </div>
      </section>

      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Modules</p>
            <h2>Choose a category</h2>
          </div>
        </div>
        <div className="category-grid">
          {modules.map((module) => (
            <CategoryCard key={module.slug} module={module} />
          ))}
        </div>
      </section>

      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Highlights</p>
            <h2>What you can do here</h2>
          </div>
        </div>
        <div className="detail-grid">
          {highlights.map((detail) => (
            <article key={detail} className="detail-card">
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default HomePage


//lists,onclick,eventhandelling