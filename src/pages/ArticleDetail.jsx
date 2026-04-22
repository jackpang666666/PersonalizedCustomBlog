import { useParams, Link } from 'react-router-dom'
import { getArticleById } from '../data/mockData'

function ArticleDetail() {
  const { id } = useParams()
  const article = getArticleById(id)

  if (!article) {
    return (
      <div style={{ textAlign: 'center', padding: '60px' }}>
        <h2>文章不存在</h2>
        <Link to="/articles" style={{ marginTop: '20px', display: 'inline-block', color: '#007bff' }}>
          返回文章列表
        </Link>
      </div>
    )
  }

  return (
    <div className="article-detail-page">
      <Link to="/articles" className="back-btn">
        ← 返回文章列表
      </Link>
      <article className="article-detail">
        <h1>{article.title}</h1>
        <div className="article-meta">
          <span>✍️ {article.author}</span>
          <span>📅 {article.date}</span>
          <span>🏷️ {article.category}</span>
          <span>⏱️ {article.readTime}</span>
        </div>
        <div 
          className="article-content" 
          dangerouslySetInnerHTML={{ __html: article.content }} 
        />
      </article>
    </div>
  )
}

export default ArticleDetail
