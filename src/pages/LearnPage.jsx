import KnowledgeCard from '../components/KnowledgeCard'
import { navigateTo } from '../utils/router'

function LearnPage({ module }) {
  return (
    <main className="page-shell">
      <section className="hero-card compact">
        <p className="eyebrow">{module.title} Learning Module</p>
        <h1>{module.fact}</h1>
        <p className="hero-copy">{module.summary}</p>
      </section>

      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Systematic Knowledge</p>
            <h2>Key topics to remember</h2>
          </div>
          <button type="button" className="primary-btn" onClick={() => navigateTo(`/quiz/${module.slug}`)}>
            Go to Quiz
          </button>
        </div>
        <div className="knowledge-grid">
          {module.learnPoints.map((section) => (
            <KnowledgeCard key={section.title} section={section} />
          ))}
        </div>
      </section>

      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Recommended Videos</p>
            <h2>Visual learning resources</h2>
          </div>
        </div>
        <div className="video-grid">
          {module.videos.map((video) => (
            <div key={video.src} className="video-card">
              <iframe src={video.src} title={video.title} allowFullScreen />
              <p>{video.title}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Visual Learning</p>
            <h2>Reference gallery</h2>
          </div>
        </div>
        <div className="image-grid">
          {module.gallery.map((image) => (
            <figure key={image.src} className="image-card">
              <img src={image.src} alt={image.alt} />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  )
}

export default LearnPage
