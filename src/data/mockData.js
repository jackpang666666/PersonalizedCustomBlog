export const articles = [
  {
    id: 1,
    title: 'React 18 新特性详解',
    excerpt: 'React 18 带来了许多令人兴奋的新特性，包括并发渲染、自动批处理、Suspense 改进等。本文将深入探讨这些新特性的使用方法和最佳实践。',
    content: `
      <p>React 18 是 React 的一个重大版本更新，它引入了许多新特性和改进，让我们来一一了解。</p>
      
      <h3>1. 并发渲染 (Concurrent Rendering)</h3>
      <p>并发渲染是 React 18 最重要的新特性之一。它允许 React 同时准备多个版本的 UI，从而提供更流畅的用户体验。</p>
      <p>通过并发渲染，React 可以中断正在进行的渲染工作，处理更紧急的更新，然后再继续之前的工作。</p>
      
      <h3>2. 自动批处理 (Automatic Batching)</h3>
      <p>在 React 18 之前，只有在 React 事件处理程序内的状态更新才会被批处理。现在，所有的状态更新都会自动批处理，包括 Promise、setTimeout、原生事件处理程序等。</p>
      
      <h3>3. Suspense 改进</h3>
      <p>Suspense 在 React 18 中得到了显著改进，现在可以更好地处理异步数据加载和代码分割。</p>
      <ul>
        <li>服务端渲染支持</li>
        <li>流式 HTML 渲染</li>
        <li>选择性注水</li>
      </ul>
      
      <h3>4. 新的 Hooks</h3>
      <p>React 18 引入了几个新的 Hooks：</p>
      <ul>
        <li><strong>useId</strong> - 用于生成稳定的唯一 ID</li>
        <li><strong>useTransition</strong> - 用于标记非紧急更新</li>
        <li><strong>useDeferredValue</strong> - 用于延迟更新 UI 的某些部分</li>
      </ul>
      
      <p>React 18 的这些新特性使得构建高性能、响应式的 React 应用变得更加容易。建议大家尽快升级到 React 18，享受这些新特性带来的便利。</p>
    `,
    author: '作者',
    date: '2026-04-15',
    category: '前端开发',
    readTime: '8 分钟'
  },
  {
    id: 2,
    title: '现代 CSS 布局技术完全指南',
    excerpt: '从 Flexbox 到 Grid，再到最新的 Container Queries，现代 CSS 提供了强大的布局能力。本文将带你全面了解这些布局技术。',
    content: `
      <p>CSS 布局在过去几年发生了翻天覆地的变化。从传统的浮动布局到现代的 Flexbox 和 Grid，再到最新的 Container Queries，CSS 布局能力越来越强大。</p>
      
      <h3>1. Flexbox 布局</h3>
      <p>Flexbox 是一维布局模型，非常适合处理行或列的布局。它提供了以下主要特性：</p>
      <ul>
        <li>灵活的尺寸调整</li>
        <li>对齐和分布控制</li>
        <li>方向反转</li>
        <li>换行控制</li>
      </ul>
      
      <h3>2. Grid 布局</h3>
      <p>Grid 是二维布局系统，可以同时处理行和列。它的主要特性包括：</p>
      <ul>
        <li>精确的网格线定位</li>
        <li>弹性轨道尺寸</li>
        <li>区域命名</li>
        <li>自动放置算法</li>
      </ul>
      
      <h3>3. Container Queries</h3>
      <p>Container Queries 是 CSS 的最新特性，允许组件根据其父容器的尺寸而非视口尺寸来调整样式。这对于构建真正可复用的组件至关重要。</p>
      
      <h3>4. 组合使用</h3>
      <p>在实际项目中，我们通常会组合使用这些布局技术：</p>
      <p><strong>Grid</strong> 用于页面整体布局和复杂的二维布局。<br>
      <strong>Flexbox</strong> 用于组件内部的一维布局和对齐。<br>
      <strong>Container Queries</strong> 用于响应式组件。</p>
      
      <p>掌握这些现代 CSS 布局技术，将使你能够轻松应对各种复杂的布局需求。</p>
    `,
    author: '作者',
    date: '2026-04-10',
    category: 'CSS',
    readTime: '10 分钟'
  },
  {
    id: 3,
    title: 'TypeScript 高级类型技巧',
    excerpt: 'TypeScript 的类型系统非常强大，本文将介绍一些高级类型技巧，帮助你写出更安全、更可维护的代码。',
    content: `
      <p>TypeScript 的类型系统是图灵完备的，这意味着你可以用它来做一些非常强大的事情。本文将介绍一些高级类型技巧。</p>
      
      <h3>1. 条件类型</h3>
      <p>条件类型允许你根据类型关系选择不同的类型：</p>
      <p><code>type IsString<T> = T extends string ? true : false;</code></p>
      
      <h3>2. 映射类型</h3>
      <p>映射类型允许你基于现有类型创建新类型：</p>
      <p><code>type Readonly<T> = { readonly [P in keyof T]: T[P]; }</code></p>
      
      <h3>3. 模板字面量类型</h3>
      <p>TypeScript 4.1 引入的模板字面量类型让字符串操作变得更加类型安全：</p>
      <p><code>type EventName<T extends string> = \`on\${Capitalize<T>}\`;</code></p>
      
      <h3>4. 递归类型</h3>
      <p>TypeScript 支持递归类型，这对于构建树状数据结构非常有用：</p>
      <ul>
        <li>嵌套对象类型</li>
        <li>递归条件类型</li>
        <li>可变元组类型</li>
      </ul>
      
      <h3>5. 类型推断技巧</h3>
      <p>掌握 infer 关键字可以让你在条件类型中提取类型信息：</p>
      <p><code>type ReturnType<T> = T extends (...args: any[]) => infer R ? R : any;</code></p>
      
      <p>这些高级类型技巧可以帮助你构建更强大、更灵活的类型系统，让你的代码更加安全和可维护。</p>
    `,
    author: '作者',
    date: '2026-04-05',
    category: 'TypeScript',
    readTime: '12 分钟'
  },
  {
    id: 4,
    title: '前端性能优化最佳实践',
    excerpt: '性能是用户体验的关键因素。本文将从加载性能和运行时性能两个方面，分享前端性能优化的最佳实践。',
    content: `
      <p>前端性能优化是一个永恒的话题。好的性能可以提升用户体验、提高转化率、改善 SEO。本文将分享一些实用的性能优化技巧。</p>
      
      <h3>1. 加载性能优化</h3>
      <p>加载性能是用户感知的第一印象，需要重点优化：</p>
      <ul>
        <li><strong>代码分割</strong> - 使用动态 import 实现按需加载</li>
        <li><strong>Tree Shaking</strong> - 移除未使用的代码</li>
        <li><strong>资源压缩</strong> - JavaScript、CSS、HTML 压缩</li>
        <li><strong>图片优化</strong> - 选择合适的格式、使用懒加载</li>
        <li><strong>CDN 加速</strong> - 将静态资源部署到 CDN</li>
        <li><strong>缓存策略</strong> - 合理使用浏览器缓存和 Service Worker</li>
      </ul>
      
      <h3>2. 运行时性能优化</h3>
      <p>运行时性能影响用户交互体验：</p>
      <ul>
        <li><strong>虚拟列表</strong> - 只渲染可见区域的列表项</li>
        <li><strong>防抖节流</strong> - 控制高频事件的触发频率</li>
        <li><strong>requestAnimationFrame</strong> - 确保动画流畅</li>
        <li><strong>Web Worker</strong> - 将计算密集型任务移到后台</li>
        <li><strong>避免强制同步布局</strong> - 批量读写 DOM</li>
      </ul>
      
      <h3>3. 性能监控</h3>
      <p>优化的前提是测量。建议使用以下工具监控性能：</p>
      <ul>
        <li>Lighthouse - 综合性能评估</li>
        <li>Web Vitals - 核心性能指标</li>
        <li>Chrome DevTools Performance - 性能分析</li>
      </ul>
      
      <p>性能优化是一个持续的过程，需要不断测量、分析、优化，才能提供最佳的用户体验。</p>
    `,
    author: '作者',
    date: '2026-03-28',
    category: '性能优化',
    readTime: '15 分钟'
  },
  {
    id: 5,
    title: 'Node.js 微服务架构实践',
    excerpt: '微服务架构已经成为现代应用开发的主流选择。本文将介绍如何使用 Node.js 构建微服务架构，包括服务拆分、通信、部署等关键环节。',
    content: `
      <p>微服务架构将单体应用拆分为多个小型、独立的服务，每个服务可以独立开发、部署和扩展。Node.js 非常适合构建微服务。</p>
      
      <h3>1. 服务拆分策略</h3>
      <p>合理的服务拆分是微服务成功的关键：</p>
      <ul>
        <li><strong>按业务能力拆分</strong> - 每个服务对应一个业务能力</li>
        <li><strong>按子域拆分</strong> - 基于领域驱动设计的子域</li>
        <li><strong>避免过度拆分</strong> - 保持服务粒度适中</li>
      </ul>
      
      <h3>2. 服务通信</h3>
      <p>微服务之间需要通信，常见方式：</p>
      <ul>
        <li><strong>同步通信</strong> - REST API、gRPC</li>
        <li><strong>异步通信</strong> - 消息队列（RabbitMQ、Kafka）</li>
        <li><strong>服务发现</strong> - Consul、etcd、Nacos</li>
      </ul>
      
      <h3>3. 数据管理</h3>
      <p>微服务的数据管理是一个挑战：</p>
      <ul>
        <li><strong>数据库每服务</strong> - 每个服务独立的数据库</li>
        <li><strong>分布式事务</strong> - Saga 模式、两阶段提交</li>
        <li><strong>事件驱动</strong> - 使用事件总线保持数据一致性</li>
      </ul>
      
      <h3>4. 部署与运维</h3>
      <p>容器化和自动化是微服务部署的标准做法：</p>
      <ul>
        <li><strong>Docker 容器化</strong> - 一致的运行环境</li>
        <li><strong>Kubernetes 编排</strong> - 自动部署、扩展、管理</li>
        <li><strong>CI/CD</strong> - 自动化构建和部署流水线</li>
        <li><strong>可观测性</strong> - 日志、指标、追踪</li>
      </ul>
      
      <p>微服务架构带来了灵活性和可扩展性，但也增加了复杂性。需要根据实际业务需求，权衡利弊，选择合适的架构策略。</p>
    `,
    author: '作者',
    date: '2026-03-20',
    category: '后端开发',
    readTime: '18 分钟'
  }
];

export const getArticles = () => articles;

export const getArticleById = (id) => {
  return articles.find(article => article.id === parseInt(id));
};
