import { createContext, useContext, useState } from 'react'

/* ============================================
   Lesson 5: Context 上下文

   本节学习内容：
   1. 创建 Context
   2. Provider 提供者
   3. useContext Hook
   4. 动态值
   ============================================ */

// ==========================================
// 1. 创建 Theme Context
// ==========================================

// 创建 context（包含 Provider 和 Consumer）
const ThemeContext = createContext()

// Theme Provider 组件
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark')

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  const value = {
    theme,
    setTheme,
    toggleTheme,
    isDark: theme === 'dark'
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

// 使用 context 的组件（消费方式一：Context.Consumer）
function ThemeDisplay() {
  return (
    <ThemeContext.Consumer>
      {(context) => (
        <div className="state-display">
          <div className="state-row">
            <span className="state-label">当前主题：</span>
            <span className="state-value">{context.theme}</span>
          </div>
          <div className="state-row">
            <span className="state-label">isDark：</span>
            <span className="state-value">{context.isDark ? 'true' : 'false'}</span>
          </div>
        </div>
      )}
    </ThemeContext.Consumer>
  )
}

// 使用 context 的组件（消费方式二：useContext Hook）
function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <button
      className="btn btn-primary"
      onClick={toggleTheme}
      style={{
        background: theme === 'dark' ? '#fb8a61' : '#8a61fb',
      }}
    >
      切换为 {theme === 'dark' ? '浅色' : '深色'} 主题
    </button>
  )
}

function ThemePreview() {
  const { theme } = useContext(ThemeContext)

  return (
    <div style={{
      padding: '20px',
      background: theme === 'dark' ? '#1a1a2e' : '#f5f5f5',
      color: theme === 'dark' ? '#eaeaea' : '#333',
      borderRadius: '8px',
      textAlign: 'center',
      transition: 'all 0.3s ease',
    }}>
      <p>这是 {theme === 'dark' ? '深色' : '浅色'} 主题预览</p>
    </div>
  )
}

// ==========================================
// 2. 用户信息 Context
// ==========================================

const UserContext = createContext()

function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: '小明',
    email: 'xiaoming@example.com',
    level: 5,
    isVip: true
  })

  const updateUser = (updates) => {
    setUser(prev => ({ ...prev, ...updates }))
  }

  const upgradeLevel = () => {
    setUser(prev => ({ ...prev, level: prev.level + 1 }))
  }

  return (
    <UserContext.Provider value={{ user, updateUser, upgradeLevel }}>
      {children}
    </UserContext.Provider>
  )
}

function UserProfile() {
  const { user } = useContext(UserContext)

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div style={{
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #fb8a61, #8a61fb)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.2rem',
        fontWeight: 600,
      }}>
        {user.name[0]}
      </div>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: 500 }}>{user.name}</span>
          {user.isVip && (
            <span style={{
              background: 'linear-gradient(135deg, #fb8a61, #8a61fb)',
              padding: '2px 8px',
              borderRadius: '4px',
              fontSize: '0.75rem',
              color: 'white'
            }}>
              VIP
            </span>
          )}
        </div>
        <div style={{ fontSize: '0.85rem', color: '#a0a0a0' }}>
          {user.email} · Lv.{user.level}
        </div>
      </div>
    </div>
  )
}

function UserControls() {
  const { updateUser, upgradeLevel } = useContext(UserContext)

  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <button
        className="btn"
        style={{ background: 'var(--color-bg-card)', color: 'var(--color-text)' }}
        onClick={() => updateUser({ name: '小红' })}
      >
        改名为小红
      </button>
      <button
        className="btn btn-primary"
        onClick={upgradeLevel}
      >
        升级
      </button>
      <button
        className="btn"
        style={{ background: 'var(--color-bg-card)', color: 'var(--color-text)' }}
        onClick={() => updateUser({ isVip: !true })}
      >
        切换VIP
      </button>
    </div>
  )
}

// ==========================================
// 3. 组合多个 Context
// ==========================================

function MultiContextDemo() {
  return (
    <div style={{
      padding: '20px',
      border: '1px solid var(--color-border)',
      borderRadius: '12px',
      marginTop: '16px'
    }}>
      <p style={{ marginBottom: '16px', color: '#a0a0a0', fontSize: '0.9rem' }}>
        嵌套使用多个 Context：
      </p>
      <UserProfile />
      <UserControls />
    </div>
  )
}

// ==========================================
// 主页面组件
// ============================================

export default function Lesson5_Context() {
  return (
    <div className="lesson-page border-lesson5">
      {/* 课程标题 */}
      <header className="lesson-header">
        <h1 className="lesson-title">
          <span style={{ color: 'var(--color-lesson5)' }}>05</span>
          Context 上下文
        </h1>
        <p className="lesson-desc">
          学习 React 中跨层级传递数据的方式，无需层层 props 穿透
        </p>
      </header>

      {/* 1. 基础 Context */}
      <section className="section">
        <h2 className="section-title">1. 创建与使用 Context</h2>
        <p>Context 允许在组件树中传递数据，而无需在每一层手动传递 props。</p>
        <div className="code-block">
          <code>{`// 1. 创建 Context
const ThemeContext = createContext()

// 2. 使用 Provider 包裹组件树
<ThemeContext.Provider value={{ theme, toggleTheme }}>
  <App />
</ThemeContext.Provider>

// 3. 在任意层级消费
const { theme } = useContext(ThemeContext)`}</code>
        </div>

        {/* 主题切换演示 */}
        <ThemeProvider>
          <div className="demo-card">
            <div className="demo-title">Theme Context 演示</div>
            <ThemeDisplay />
            <div style={{ marginTop: '16px' }}>
              <ThemeToggle />
            </div>
            <ThemePreview />
          </div>
        </ThemeProvider>
      </section>

      {/* 2. 用户信息 Context */}
      <section className="section">
        <h2 className="section-title">2. 实践：用户信息 Context</h2>
        <p>用 Context 实现用户状态管理，在任意组件中访问和更新用户数据。</p>
        <div className="code-block">
          <code>{`const UserContext = createContext()

<UserContext.Provider value={{ user, updateUser }}>
  <Dashboard />
</UserContext.Provider>

// 在任何子组件中
const { user, upgradeLevel } = useContext(UserContext)`}</code>
        </div>
        <UserProvider>
          <div className="demo-card">
            <div className="demo-title">User Context 演示</div>
            <UserProfile />
            <div style={{ marginTop: '16px' }}>
              <UserControls />
            </div>
            <MultiContextDemo />
          </div>
        </UserProvider>
      </section>

      {/* 3. 使用时机 */}
      <section className="section">
        <h2 className="section-title">3. 何时使用 Context</h2>
        <div className="code-block">
          <code>{`// 适合：全局需要的数据
- 主题（深色/浅色）
- 用户登录信息
- 语言设置
- 全局配置

// 不适合：频繁变化的数据
- 表单输入状态
- 列表选中状态
- 临时 UI 状态`}</code>
        </div>
      </section>

      {/* 提示框 */}
      <div className="tip">
        <div className="tip-title">💡 关键知识点</div>
        <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
          <li>Context 避免了 props 一层层传递的麻烦</li>
          <li>使用 <code>createContext()</code> 创建 Context</li>
          <li>使用 <code>&lt;Context.Provider&gt;</code> 提供值</li>
          <li>使用 <code>useContext()</code> 或 <code>&lt;Context.Consumer&gt;</code> 消费</li>
          <li>注意：Context 会导致组件不必要的重新渲染，谨慎使用</li>
        </ul>
      </div>
    </div>
  )
}