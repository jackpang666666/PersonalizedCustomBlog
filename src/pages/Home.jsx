import { Link } from 'react-router-dom'
import { getArticles } from '../data/mockData'

function Home() {
  const articles = getArticles().slice(0, 3)

  return (
    <div className="home">
      <section className="hero">
        <h1 className="hero-title">欢迎来到我的博客</h1>
        <p className="hero-subtitle">记录技术、分享生活、探索未知</p>
        <Link to="/articles" className="hero-btn">
          浏览文章
        </Link>
      </section>

      <section className="features-section">
        <h2 className="page-title">功能模块</h2>
        <div className="features">
          <Link to="/articles" className="feature-card">
            <h3>📝 文章</h3>
            <p>技术文章、学习笔记、开发经验分享</p>
          </Link>
          <div className="feature-card">
            <h3>📷 相册</h3>
            <p>生活照片、旅行记录（即将上线）</p>
          </div>
          <div className="feature-card">
            <h3>💬 留言</h3>
            <p>在线留言、互动交流（即将上线）</p>
          </div>
          <div className="feature-card">
            <h3>📚 专栏</h3>
            <p>专题文章、系列教程（即将上线）</p>
          </div>
        </div>
      </section>

      <section className="latest-articles">
        <h2 className="page-title">最新文章</h2>
        <div className="article-list">
          {articles.map(article => (
            <Link 
              to={`/articles/${article.id}`} 
              key={article.id} 
              className="article-item"
            >
              <h2>{article.title}</h2>
              <div className="article-meta">
                <span>📅 {article.date}</span>
                <span>🏷️ {article.category}</span>
                <span>⏱️ {article.readTime}</span>
              </div>
              <p className="article-excerpt">{article.excerpt}</p>
            </Link>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <Link to="/articles" className="hero-btn" style={{ background: '#667eea', color: 'white' }}>
            查看更多文章
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
