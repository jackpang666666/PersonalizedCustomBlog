import { Link } from 'react-router-dom'
import { getArticles } from '../data/mockData'

function Home() {
  const articles = getArticles()
  const latestArticles = articles.slice(0, 3)
  const featuredArticles = articles.slice(0, 4)

  const techStack = [
    { name: 'React', color: '#61DAFB' },
    { name: 'Vue', color: '#4FC08D' },
    { name: 'TypeScript', color: '#3178C6' },
    { name: 'Node.js', color: '#339933' },
    { name: 'CSS3', color: '#1572B6' },
    { name: 'JavaScript', color: '#F7DF1E' },
    { name: 'Docker', color: '#2496ED' },
    { name: 'Git', color: '#F05032' },
  ]

  const categories = [
    { name: '前端开发', count: 12, icon: '💻' },
    { name: '后端开发', count: 8, icon: '⚙️' },
    { name: 'CSS', count: 5, icon: '🎨' },
    { name: '性能优化', count: 4, icon: '⚡' },
    { name: 'TypeScript', count: 6, icon: '📘' },
  ]

  return (
    <div className="home">
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-avatar">
            <img 
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20developer%20avatar%20portrait%20minimalist%20style&image_size=square" 
              alt="头像" 
              className="avatar-img"
            />
          </div>
          <div className="hero-text">
            <h1 className="hero-greeting">你好，我是 <span className="hero-name">开发者</span></h1>
            <p className="hero-title-text">全栈开发工程师 / 技术博主</p>
            <p className="hero-description">
              热爱技术，喜欢分享。专注于 Web 前端开发、Node.js、架构设计等领域。
              在这里记录我的学习心得、技术探索和生活感悟。
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">{articles.length}</span>
                <span className="stat-label">篇文章</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5</span>
                <span className="stat-label">年经验</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">1000+</span>
                <span className="stat-label">访问量</span>
              </div>
            </div>
            <div className="hero-actions">
              <Link to="/articles" className="btn-primary">
                浏览文章
              </Link>
              <a href="#" className="btn-secondary">
                关于我
              </a>
            </div>
          </div>
        </div>
        <div className="hero-bg-pattern"></div>
      </section>

      <section className="about-section">
        <div className="section-header">
          <h2 className="section-title">关于我</h2>
          <p className="section-subtitle">了解更多</p>
        </div>
        <div className="about-content">
          <div className="about-cards">
            <div className="about-card">
              <div className="about-icon">🎯</div>
              <h3>专注前端</h3>
              <p>拥有 5 年+ 前端开发经验，精通 React、Vue 等主流框架，注重代码质量和用户体验。</p>
            </div>
            <div className="about-card">
              <div className="about-icon">🚀</div>
              <h3>全栈能力</h3>
              <p>熟悉 Node.js 后端开发，能够独立完成从前端到后端的完整项目开发。</p>
            </div>
            <div className="about-card">
              <div className="about-icon">📚</div>
              <h3>持续学习</h3>
              <p>热爱学习新技术，关注前端生态发展，乐于分享技术心得和最佳实践。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="tech-section">
        <div className="section-header">
          <h2 className="section-title">技术栈</h2>
          <p className="section-subtitle">常用技术</p>
        </div>
        <div className="tech-grid">
          {techStack.map((tech, index) => (
            <div 
              key={tech.name} 
              className="tech-item"
              style={{ '--tech-color': tech.color }}
            >
              <span className="tech-name">{tech.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="featured-section">
        <div className="section-header">
          <h2 className="section-title">精选文章</h2>
          <p className="section-subtitle">推荐阅读</p>
        </div>
        <div className="featured-grid">
          {featuredArticles.map((article, index) => (
            <Link 
              to={`/articles/${article.id}`} 
              key={article.id}
              className={`featured-card ${index === 0 ? 'featured-large' : ''}`}
            >
              <div className="featured-image">
                <img 
                  src={index === 0 
                    ? "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20web%20development%20concept%20abstract%20design&image_size=landscape_16_9"
                    : "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=technology%20code%20programming%20abstract%20background&image_size=square"
                  }
                  alt={article.title}
                />
                <div className="featured-overlay"></div>
              </div>
              <div className="featured-content">
                <span className="featured-category">{article.category}</span>
                <h3 className="featured-title">{article.title}</h3>
                <p className="featured-excerpt">{article.excerpt}</p>
                <div className="featured-meta">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="latest-section">
        <div className="latest-header">
          <div className="section-header">
            <h2 className="section-title">最新文章</h2>
            <p className="section-subtitle">更新动态</p>
          </div>
          <Link to="/articles" className="view-all-link">
            查看全部 →
          </Link>
        </div>
        <div className="latest-list">
          {latestArticles.map((article, index) => (
            <Link 
              to={`/articles/${article.id}`} 
              key={article.id}
              className="latest-item"
            >
              <div className="latest-number">{String(index + 1).padStart(2, '0')}</div>
              <div className="latest-info">
                <h3 className="latest-title">{article.title}</h3>
                <div className="latest-meta">
                  <span className="latest-category">{article.category}</span>
                  <span className="latest-date">{article.date}</span>
                </div>
              </div>
              <span className="latest-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="categories-section">
        <div className="section-header">
          <h2 className="section-title">文章分类</h2>
          <p className="section-subtitle">按分类浏览</p>
        </div>
        <div className="categories-grid">
          {categories.map((category) => (
            <Link to="/articles" key={category.name} className="category-card">
              <span className="category-icon">{category.icon}</span>
              <div className="category-info">
                <h3 className="category-name">{category.name}</h3>
                <span className="category-count">{category.count} 篇文章</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>想了解更多？</h2>
          <p>欢迎浏览我的文章，或者与我交流技术心得</p>
          <div className="cta-actions">
            <Link to="/articles" className="btn-primary btn-lg">
              开始阅读
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
