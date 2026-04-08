function KnowledgeCard({ section }) {
  return (
    <article className="knowledge-card">
      <h3>{section.title}</h3>
      <ul>
        {section.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  )
}

export default KnowledgeCard
