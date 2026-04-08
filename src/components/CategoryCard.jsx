import { navigateTo } from '../utils/router'

function CategoryCard({ module }) {
  return (
    <article className="category-card">
      <p className="card-tag">{module.accent}</p>
      <h3>{module.title}</h3>
      <p>{module.summary}</p>
      <div className="card-actions">
        <button type="button" className="primary-btn" onClick={() => navigateTo(`/learn/${module.slug}`)}>
          Learn
        </button>
        <button type="button" className="secondary-btn" onClick={() => navigateTo(`/quiz/${module.slug}`)}>
          Quiz
        </button>
      </div>
    </article>
  )
}

export default CategoryCard
