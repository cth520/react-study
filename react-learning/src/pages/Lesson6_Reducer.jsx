import { useReducer, useState } from 'react'

/* ============================================
   Lesson 6: useReducer 状态管理

   本节学习内容：
   1. reducer 函数设计
   2. useReducer 基础用法
   3. 配合 Context 使用
   4. 复杂状态逻辑
   ============================================ */

// ==========================================
// 1. 计数器 Reducer
// ==========================================

// reducer 函数：接收当前状态和 action，返回新状态
function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 }
    case 'DECREMENT':
      return { count: state.count - 1 }
    case 'RESET':
      return { count: 0 }
    case 'SET':
      return { count: action.payload }
    default:
      return state
  }
}

function CounterWithReducer() {
  // useReducer(reducer, 初始状态)
  const [state, dispatch] = useReducer(counterReducer, { count: 0 })

  return (
    <div>
      <div className="counter-demo" style={{ justifyContent: 'center' }}>
        <button
          className="btn btn-primary"
          onClick={() => dispatch({ type: 'DECREMENT' })}
        >
          - 减少
        </button>
        <span className="counter-value">{state.count}</span>
        <button
          className="btn btn-primary"
          onClick={() => dispatch({ type: 'INCREMENT' })}
        >
          + 增加
        </button>
      </div>
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '12px' }}>
        <button
          className="btn"
          style={{ background: 'var(--color-bg-card)', color: 'var(--color-text)' }}
          onClick={() => dispatch({ type: 'RESET' })}
        >
          重置
        </button>
        <button
          className="btn"
          style={{ background: 'var(--color-bg-card)', color: 'var(--color-text)' }}
          onClick={() => dispatch({ type: 'SET', payload: 10 })}
        >
          设为 10
        </button>
      </div>
    </div>
  )
}

// ==========================================
// 2. 任务列表 Reducer
// ==========================================

// 任务状态
const initialTasksState = {
  tasks: [
    { id: 1, text: '学习 useReducer', done: false, priority: 'high' },
    { id: 2, text: '完成练习项目', done: true, priority: 'medium' },
    { id: 3, text: '掌握 Context', done: false, priority: 'low' },
  ],
  filter: 'all', // all, active, done
}

// 任务 Reducer
function tasksReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            id: Date.now(),
            text: action.payload,
            done: false,
            priority: 'medium'
          }
        ]
      }

    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, done: !task.done }
            : task
        )
      }

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      }

    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload
      }

    case 'CLEAR_DONE':
      return {
        ...state,
        tasks: state.tasks.filter(task => !task.done)
      }

    default:
      return state
  }
}

function TasksWithReducer() {
  const [state, dispatch] = useReducer(tasksReducer, initialTasksState)
  const [input, setInput] = useState('')

  const addTask = () => {
    if (!input.trim()) return
    dispatch({ type: 'ADD_TASK', payload: input })
    setInput('')
  }

  const filteredTasks = state.tasks.filter(task => {
    if (state.filter === 'active') return !task.done
    if (state.filter === 'done') return task.done
    return true
  })

  return (
    <div>
      {/* 添加任务 */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input
          type="text"
          className="input-demo"
          placeholder="添加新任务..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
        />
        <button className="btn btn-primary" onClick={addTask}>添加</button>
      </div>

      {/* 筛选器 */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {['all', 'active', 'done'].map(f => (
          <button
            key={f}
            className={`theme-btn ${state.filter === f ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_FILTER', payload: f })}
          >
            {f === 'all' ? '全部' : f === 'active' ? '进行中' : '已完成'}
          </button>
        ))}
        <button
          className="btn"
          style={{
            background: 'var(--color-bg-card)',
            color: 'var(--color-text)',
            padding: '6px 12px',
            fontSize: '0.85rem'
          }}
          onClick={() => dispatch({ type: 'CLEAR_DONE' })}
        >
          清除已完成
        </button>
      </div>

      {/* 任务列表 */}
      <div className="list-demo">
        {filteredTasks.map(task => (
          <div key={task.id} className="list-item">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => dispatch({ type: 'TOGGLE_TASK', payload: task.id })}
              />
              <span style={{ textDecoration: task.done ? 'line-through' : 'none' }}>
                {task.text}
              </span>
              <span style={{
                fontSize: '0.75rem',
                padding: '2px 6px',
                borderRadius: '4px',
                background: task.priority === 'high' ? '#f87171' :
                           task.priority === 'medium' ? '#fbbf24' : '#61dafb',
                color: '#1a1a2e'
              }}>
                {task.priority}
              </span>
            </label>
            <button
              onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#f87171',
                cursor: 'pointer',
              }}
            >
              删除
            </button>
          </div>
        ))}
      </div>
      <p style={{ marginTop: '12px', fontSize: '0.85rem', color: '#a0a0a0' }}>
        共 {state.tasks.length} 个任务，{state.tasks.filter(t => t.done).length} 个已完成
      </p>
    </div>
  )
}

// ==========================================
// 3. 购物车 Reducer（复杂状态）
// ==========================================

const cartInitialState = {
  items: [
    { id: 1, name: 'React 入门', price: 99, quantity: 1 },
    { id: 2, name: '深入原理', price: 199, quantity: 2 },
  ],
  coupon: null,
  discount: 0,
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItem = state.items.find(item => item.id === action.payload.id)
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      }

    case 'UPDATE_QUANTITY':
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(item => item.id !== action.payload.id)
        }
      }
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      }

    case 'APPLY_COUPON':
      if (action.payload === 'SAVE20') {
        return { ...state, coupon: 'SAVE20', discount: 0.2 }
      }
      return state

    case 'CLEAR_CART':
      return { items: [], coupon: null, discount: 0 }

    default:
      return state
  }
}

function ShoppingCart() {
  const [state, dispatch] = useReducer(cartReducer, cartInitialState)
  const [newItemName, setNewItemName] = useState('')

  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discountAmount = subtotal * state.discount
  const total = subtotal - discountAmount

  const addNewItem = () => {
    if (!newItemName.trim()) return
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: Date.now(),
        name: newItemName,
        price: Math.floor(Math.random() * 100) + 50,
        quantity: 1
      }
    })
    setNewItemName('')
  }

  return (
    <div>
      {/* 商品列表 */}
      <div className="list-demo">
        {state.items.map(item => (
          <div key={item.id} className="list-item">
            <div>
              <div>{item.name}</div>
              <div style={{ fontSize: '0.85rem', color: '#a0a0a0' }}>
                ¥{item.price} × {item.quantity}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                className="btn"
                style={{ padding: '4px 8px', fontSize: '0.8rem' }}
                onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity - 1 } })}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                className="btn"
                style={{ padding: '4px 8px', fontSize: '0.8rem' }}
                onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity + 1 } })}
              >
                +
              </button>
              <button
                onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
                style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer' }}
              >
                删除
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 添加商品 */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
        <input
          type="text"
          className="input-demo"
          placeholder="商品名称"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
        />
        <button className="btn btn-primary" onClick={addNewItem}>添加商品</button>
      </div>

      {/* 优惠券 */}
      <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
        <button
          className="theme-btn"
          onClick={() => dispatch({ type: 'APPLY_COUPON', payload: 'SAVE20' })}
        >
          使用 SAVE20 (8折)
        </button>
        {state.coupon && (
          <span style={{ color: '#4ade80', fontSize: '0.85rem' }}>
            已应用优惠券
          </span>
        )}
      </div>

      {/* 价格汇总 */}
      <div className="state-display" style={{ marginTop: '16px' }}>
        <div className="state-row">
          <span className="state-label">小计：</span>
          <span className="state-value">¥{subtotal}</span>
        </div>
        {state.discount > 0 && (
          <div className="state-row">
            <span className="state-label">折扣：</span>
            <span className="state-value" style={{ color: '#4ade80' }}>-¥{discountAmount.toFixed(2)}</span>
          </div>
        )}
        <div className="state-row" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '8px', marginTop: '8px' }}>
          <span className="state-label" style={{ fontWeight: 600 }}>总计：</span>
          <span className="state-value" style={{ fontSize: '1.2rem', fontWeight: 600 }}>¥{total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}

// ==========================================
// 主页面组件
// ============================================

export default function Lesson6_Reducer() {
  return (
    <div className="lesson-page border-lesson6">
      {/* 课程标题 */}
      <header className="lesson-header">
        <h1 className="lesson-title">
          <span style={{ color: 'var(--color-lesson6)' }}>06</span>
          useReducer 状态管理
        </h1>
        <p className="lesson-desc">
          学习使用 useReducer 管理复杂状态，以及 reducer 模式的优势
        </p>
      </header>

      {/* 1. 基础 Reducer */}
      <section className="section">
        <h2 className="section-title">1. useReducer 基础</h2>
        <p>useReducer 是 useState 的替代方案，适合复杂的状态逻辑。</p>
        <div className="code-block">
          <code>{`// reducer 函数：接收状态和 action，返回新状态
function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 }
    case 'DECREMENT':
      return { count: state.count - 1 }
    default:
      return state
  }
}

// 使用
const [state, dispatch] = useReducer(reducer, { count: 0 })

// 派发 action
dispatch({ type: 'INCREMENT' })`}</code>
        </div>
        <div className="demo-card">
          <div className="demo-title">计数器</div>
          <CounterWithReducer />
        </div>
      </section>

      {/* 2. 任务列表示例 */}
      <section className="section">
        <h2 className="section-title">2. 任务列表</h2>
        <p>useReducer 非常适合有多 种操作类型的场景。</p>
        <div className="code-block">
          <code>{`// action 类型清晰，便于维护
dispatch({ type: 'ADD_TASK', payload: '新任务' })
dispatch({ type: 'TOGGLE_TASK', payload: 1 })
dispatch({ type: 'DELETE_TASK', payload: 1 })
dispatch({ type: 'SET_FILTER', payload: 'active' })`}</code>
        </div>
        <div className="demo-card">
          <div className="demo-title">任务管理</div>
          <TasksWithReducer />
        </div>
      </section>

      {/* 3. 购物车示例 */}
      <section className="section">
        <h2 className="section-title">3. 购物车（复杂状态）</h2>
        <p>处理多维状态：商品列表、数量、优惠券、折扣等。</p>
        <div className="demo-card">
          <div className="demo-title">购物车</div>
          <ShoppingCart />
        </div>
      </section>

      {/* 4. vs useState */}
      <section className="section">
        <h2 className="section-title">4. useReducer vs useState</h2>
        <div className="code-block">
          <code>{`// useState - 适合简单、独立的值
const [count, setCount] = useState(0)
setCount(5)

// useReducer - 适合复杂、有关联的状态
const [state, dispatch] = useReducer(reducer, initialState)
dispatch({ type: 'INCREMENT', payload: 5 })

// 选择指南：
// - 状态是简单值（数字、字符串、布尔）→ useState
// - 状态是对象/数组，有多个操作 → useReducer
// - 相关联的状态需要一起更新 → useReducer`}</code>
        </div>
      </section>

      {/* 提示框 */}
      <div className="tip">
        <div className="tip-title">💡 关键知识点</div>
        <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
          <li>reducer 是纯函数，不应该有副作用</li>
          <li>action 是描述"做什么"的对象</li>
          <li>switch 比多个 if 更清晰，推荐使用</li>
          <li>useReducer 返回 <code>[state, dispatch]</code></li>
          <li>dispatch 可以传递额外数据（payload）</li>
        </ul>
      </div>
    </div>
  )
}