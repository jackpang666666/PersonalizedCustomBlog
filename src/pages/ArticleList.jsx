import { Link } from 'react-router-dom'
import { getArticles } from '../data/mockData'

function ArticleList() {
  const articles = getArticles()

  return (
    <div className="article-list-page">
      <h1 className="page-title">文章列表</h1>
      <div className="article-list">
        {articles.map(article => (
          <Link 
            to={`/articles/${article.id}`} 
            key={article.id} 
            className="article-item"
          >
            <h2>{article.title}</h2>
            <div className="article-meta">
              <span>✍️ {article.author}</span>
              <span>📅 {article.date}</span>
              <span>🏷️ {article.category}</span>
              <span>⏱️ {article.readTime}</span>
            </div>
            <p className="article-excerpt">{article.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default ArticleList
