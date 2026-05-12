import { useState, useEffect, useCallback } from 'react'

/* ============================================
   Lesson 7: 自定义 Hooks

   本节学习内容：
   1. 自定义 Hook 概念
   2. useWindowSize 窗口尺寸
   3. useFetch 数据请求
   4. useLocalStorage 持久化
   ============================================ */

// ==========================================
// 1. useWindowSize - 监听窗口尺寸
// ==========================================

function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    // 处理窗口尺寸变化
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    // 监听 resize 事件
    window.addEventListener('resize', handleResize)

    // 清理函数
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return size
}

function WindowSizeDemo() {
  const { width, height } = useWindowSize()

  return (
    <div className="state-display">
      <div className="state-row">
        <span className="state-label">窗口宽度：</span>
        <span className="state-value">{width}px</span>
      </div>
      <div className="state-row">
        <span className="state-label">窗口高度：</span>
        <span className="state-value">{height}px</span>
      </div>
      <p style={{ fontSize: '0.85rem', color: '#a0a0a0', marginTop: '8px' }}>
        调整浏览器窗口大小查看变化
      </p>
    </div>
  )
}

// ==========================================
// 2. useFetch - 数据请求
// ==========================================

function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // 重置状态
    setLoading(true)
    setError(null)

    let cancelled = false

    const fetchData = async () => {
      try {
        // 模拟请求延迟
        await new Promise(resolve => setTimeout(resolve, 1000))

        if (cancelled) return

        // 模拟数据
        const mockData = {
          posts: [
            { id: 1, title: 'React 基础入门', author: '张三', likes: 120 },
            { id: 2, title: '深入理解 Hooks', author: '李四', likes: 85 },
            { id: 3, title: '状态管理最佳实践', author: '王五', likes: 200 },
          ],
          stats: {
            totalPosts: 3,
            totalLikes: 405
          }
        }

        setData(mockData)
        setLoading(false)
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
          setLoading(false)
        }
      }
    }

    fetchData()

    // 清理函数
    return () => { cancelled = true }
  }, [url])

  return { data, loading, error }
}

function FetchDemo() {
  const { data, loading, error } = useFetch('/api/posts')

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>加载中...</div>
  }

  if (error) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', color: '#f87171' }}>
        错误：{error}
      </div>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: '16px', padding: '12px', background: 'var(--color-bg)', borderRadius: '8px' }}>
        <span style={{ color: '#a0a0a0' }}>统计数据：</span>
        <span style={{ color: '#61dafb' }}>{data.stats.totalPosts}</span> 篇文章，
        <span style={{ color: '#4ade80' }}>{data.stats.totalLikes}</span> 个点赞
      </div>
      <div className="list-demo">
        {data.posts.map(post => (
          <div key={post.id} className="list-item">
            <div>
              <div style={{ fontWeight: 500 }}>{post.title}</div>
              <div style={{ fontSize: '0.85rem', color: '#a0a0a0' }}>作者：{post.author}</div>
            </div>
            <span style={{ color: '#fb8a61' }}>♥ {post.likes}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ==========================================
// 3. useLocalStorage - 本地存储
// ==========================================

function useLocalStorage(key, initialValue) {
  // 从 localStorage 读取初始值
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  // 更新 localStorage
  const setValue = (value) => {
    try {
      // 允许 value 是函数（和 setState 类似）
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error)
    }
  }

  return [storedValue, setValue]
}

function LocalStorageDemo() {
  const [name, setName] = useLocalStorage('demo-name', '')
  const [count, setCount] = useLocalStorage('demo-count', 0)
  const [theme, setTheme] = useLocalStorage('demo-theme', 'dark')

  const clearAll = () => {
    setName('')
    setCount(0)
    setTheme('dark')
  }

  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: '#a0a0a0' }}>
            名字（持久化）
          </label>
          <input
            type="text"
            className="input-demo"
            placeholder="输入你的名字..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: '#a0a0a0' }}>
            计数（持久化）
          </label>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              className="btn"
              style={{ background: 'var(--color-bg-card)', color: 'var(--color-text)' }}
              onClick={() => setCount(c => c - 1)}
            >
              - 减少
            </button>
            <span className="counter-value">{count}</span>
            <button
              className="btn btn-primary"
              onClick={() => setCount(c => c + 1)}
            >
              + 增加
            </button>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: '#a0a0a0' }}>
            主题
          </label>
          <div className="theme-selector">
            {['dark', 'light', 'blue'].map(t => (
              <button
                key={t}
                className={`theme-btn ${theme === t ? 'active' : ''}`}
                onClick={() => setTheme(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="state-display" style={{ marginTop: '16px' }}>
        <div className="state-row">
          <span className="state-label">localStorage:</span>
        </div>
        <div className="state-row">
          <span className="state-label">demo-name:</span>
          <span className="state-value">{name || '(empty)'}</span>
        </div>
        <div className="state-row">
          <span className="state-label">demo-count:</span>
          <span className="state-value">{count}</span>
        </div>
        <div className="state-row">
          <span className="state-label">demo-theme:</span>
          <span className="state-value">{theme}</span>
        </div>
      </div>

      <p style={{ marginTop: '12px', fontSize: '0.85rem', color: '#a0a0a0' }}>
        💡 刷新页面后数据会保留（存储在浏览器 localStorage 中）
      </p>

      <button
        onClick={clearAll}
        style={{
          marginTop: '12px',
          background: 'transparent',
          border: '1px solid #f87171',
          color: '#f87171',
          padding: '8px 16px',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '0.9rem'
        }}
      >
        清除所有数据
      </button>
    </div>
  )
}

// ==========================================
// 4. useToggle - 布尔切换
// ==========================================

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)

  const toggle = useCallback(() => {
    setValue(v => !v)
  }, [])

  return [value, toggle]
}

function ToggleDemo() {
  const [isOn, toggleOn] = useToggle(false)
  const [isVisible, toggleVisible] = useToggle(true)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <button className="btn btn-primary" onClick={toggleOn}>
          切换开关
        </button>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          marginLeft: '16px',
          gap: '8px'
        }}>
          <div style={{
            width: '48px',
            height: '24px',
            background: isOn ? '#4ade80' : '#374151',
            borderRadius: '12px',
            position: 'relative',
            transition: 'background 0.2s'
          }}>
            <div style={{
              width: '20px',
              height: '20px',
              background: 'white',
              borderRadius: '50%',
              position: 'absolute',
              top: '2px',
              left: isOn ? '26px' : '2px',
              transition: 'left 0.2s'
            }} />
          </div>
          <span>{isOn ? 'ON' : 'OFF'}</span>
        </div>
      </div>

      <div>
        <button
          className="btn"
          style={{ background: 'var(--color-bg-card)', color: 'var(--color-text)' }}
          onClick={toggleVisible}
        >
          切换内容可见性
        </button>
        {isVisible && (
          <div style={{
            marginTop: '12px',
            padding: '16px',
            background: 'var(--color-bg)',
            borderRadius: '8px',
          }}>
            这段文字可以被显示或隐藏
          </div>
        )}
      </div>
    </div>
  )
}

// ==========================================
// 5. useDebounce - 防抖
// ==========================================

function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

function DebounceDemo() {
  const [input, setInput] = useState('')
  const debouncedInput = useDebounce(input, 500)

  return (
    <div>
      <input
        type="text"
        className="input-demo"
        placeholder="输入内容进行搜索..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <div className="state-display" style={{ marginTop: '12px' }}>
        <div className="state-row">
          <span className="state-label">当前输入：</span>
          <span className="state-value">{input || '(empty)'}</span>
        </div>
        <div className="state-row">
          <span className="state-label">防抖后的值：</span>
          <span className="state-value">{debouncedInput || '(empty)'}</span>
        </div>
      </div>
      <p style={{ fontSize: '0.85rem', color: '#a0a0a0', marginTop: '8px' }}>
        💡 停止输入 500ms 后才会更新"防抖后的值"
      </p>
    </div>
  )
}

// ==========================================
// 主页面组件
// ============================================

export default function Lesson7_Hooks() {
  return (
    <div className="lesson-page border-lesson7">
      {/* 课程标题 */}
      <header className="lesson-header">
        <h1 className="lesson-title">
          <span style={{ color: 'var(--color-lesson7)' }}>07</span>
          自定义 Hooks
        </h1>
        <p className="lesson-desc">
          学习抽取逻辑为自定义 Hook，实现代码复用和逻辑抽象
        </p>
      </header>

      {/* 1. 什么是自定义 Hook */}
      <section className="section">
        <h2 className="section-title">1. 自定义 Hook 概念</h2>
        <p>自定义 Hook 是一个函数，以 <code>use</code> 开头，内部可以调用其他 Hook。</p>
        <div className="code-block">
          <code>{`// 创建一个 useWindowSize Hook
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    // ... 监听窗口变化
  }, [])

  return size
}

// 在组件中使用
function MyComponent() {
  const { width, height } = useWindowSize()
  // ...
}`}</code>
        </div>
      </section>

      {/* 2. useWindowSize */}
      <section className="section">
        <h2 className="section-title">2. useWindowSize - 窗口尺寸</h2>
        <div className="demo-card">
          <div className="demo-title">窗口尺寸监听</div>
          <WindowSizeDemo />
        </div>
      </section>

      {/* 3. useFetch */}
      <section className="section">
        <h2 className="section-title">3. useFetch - 数据请求</h2>
        <div className="demo-card">
          <div className="demo-title">文章列表（模拟请求）</div>
          <FetchDemo />
        </div>
      </section>

      {/* 4. useLocalStorage */}
      <section className="section">
        <h2 className="section-title">4. useLocalStorage - 本地存储</h2>
        <div className="demo-card">
          <div className="demo-title">数据持久化示例</div>
          <LocalStorageDemo />
        </div>
      </section>

      {/* 5. useToggle */}
      <section className="section">
        <h2 className="section-title">5. useToggle - 布尔切换</h2>
        <div className="demo-card">
          <div className="demo-title">切换示例</div>
          <ToggleDemo />
        </div>
      </section>

      {/* 6. useDebounce */}
      <section className="section">
        <h2 className="section-title">6. useDebounce - 防抖</h2>
        <div className="demo-card">
          <div className="demo-title">搜索防抖</div>
          <DebounceDemo />
        </div>
      </section>

      {/* 提示框 */}
      <div className="tip">
        <div className="tip-title">💡 关键知识点</div>
        <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
          <li>自定义 Hook 必须以 <code>use</code> 开头</li>
          <li>Hook 之间可以互相调用</li>
          <li>自定义 Hook 用于抽取可复用的逻辑</li>
          <li>每个使用自定义 Hook 的组件都有独立的状态</li>
          <li>常见自定义 Hook：<code>useLocalStorage</code>、<code>useFetch</code>、<code>useDebounce</code></li>
        </ul>
      </div>
    </div>
  )
}