import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ArticleList from './pages/ArticleList'
import ArticleDetail from './pages/ArticleDetail'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <nav className="nav">
          <Link to="/" className="logo">个人博客</Link>
          <div className="nav-links">
            <Link to="/" className="nav-link">首页</Link>
            <Link to="/articles" className="nav-link">文章</Link>
            <Link to="#" className="nav-link disabled">相册</Link>
            <Link to="#" className="nav-link disabled">留言</Link>
            <Link to="#" className="nav-link disabled">专栏</Link>
          </div>
        </nav>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/articles" element={<ArticleList />} />
          <Route path="/articles/:id" element={<ArticleDetail />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>© 2026 个人博客. 保留所有权利.</p>
      </footer>
    </div>
  )
}

export default App
