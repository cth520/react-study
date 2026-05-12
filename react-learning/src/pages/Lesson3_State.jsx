import { useState } from 'react'
import { Card, Tag, Typography, Space, Input, Button, List, Checkbox, Divider, Statistic } from 'antd'
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

/* ============================================
   Lesson 3: State 状态管理
   ============================================ */

function BasicCounter() {
  const [count, setCount] = useState(0)

  return (
    <Space>
      <Button icon={<ArrowDownOutlined />} onClick={() => setCount(c => c - 1)}>减少</Button>
      <Statistic value={count} style={{ width: 80, textAlign: 'center' }} />
      <Button type="primary" icon={<ArrowUpOutlined />} onClick={() => setCount(c => c + 1)}>增加</Button>
    </Space>
  )
}

function NameInput() {
  const [name, setName] = useState('')

  return (
    <Space direction="vertical" size="small">
      <Input
        placeholder="输入你的名字"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ width: 200 }}
      />
      <Text type="secondary">你好，{name || '陌生人'}！</Text>
    </Space>
  )
}

function UserForm() {
  const [user, setUser] = useState({ name: '', email: '', age: '' })

  const handleChange = (field) => (e) => {
    setUser({ ...user, [field]: e.target.value })
  }

  return (
    <Space direction="vertical" size="small" style={{ width: '100%', maxWidth: 400 }}>
      <Input placeholder="姓名" value={user.name} onChange={handleChange('name')} />
      <Input placeholder="邮箱" value={user.email} onChange={handleChange('email')} />
      <Input placeholder="年龄" type="number" value={user.age} onChange={handleChange('age')} />
      <Card size="small" style={{ background: '#f5f5f5' }}>
        <Space direction="vertical" size="small">
          <Text><Text type="secondary">name:</Text> {user.name || '(empty)'}</Text>
          <Text><Text type="secondary">email:</Text> {user.email || '(empty)'}</Text>
          <Text><Text type="secondary">age:</Text> {user.age || '(empty)'}</Text>
        </Space>
      </Card>
    </Space>
  )
}

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: '学习 React', done: false },
    { id: 2, text: '做练习项目', done: true },
    { id: 3, text: '掌握 Hooks', done: false },
  ])
  const [input, setInput] = useState('')

  const addTodo = () => {
    if (!input.trim()) return
    setTodos([...todos, { id: Date.now(), text: input, done: false }])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, done: !todo.done } : todo))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <Space direction="vertical" size="small" style={{ width: '100%' }}>
      <Space>
        <Input
          placeholder="添加新任务..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          style={{ width: 200 }}
        />
        <Button type="primary" onClick={addTodo}>添加</Button>
      </Space>
      <List
        size="small"
        dataSource={todos}
        rowKey="id"
        renderItem={todo => (
          <List.Item
            actions={[<Button type="link" danger size="small" onClick={() => deleteTodo(todo.id)}>删除</Button>]}
          >
            <Checkbox checked={todo.done} onChange={() => toggleTodo(todo.id)}>
              <Text delete={todo.done}>{todo.text}</Text>
            </Checkbox>
          </List.Item>
        )}
      />
    </Space>
  )
}

function AdvancedCounter() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(prev => prev + 1)
  const decrement = () => setCount(prev => prev - 1)
  const reset = () => setCount(0)

  return (
    <Space direction="vertical" size="middle" align="center">
      <Space>
        <Button onClick={decrement}>-</Button>
        <Statistic value={count} style={{ width: 80 }} />
        <Button type="primary" onClick={increment}>+</Button>
      </Space>
      <Button onClick={reset}>重置</Button>
    </Space>
  )
}

export default function Lesson3_State() {
  return (
    <Card className="lesson-page" bordered={false}>
      <header className="lesson-header">
        <Title level={2} style={{ marginBottom: 8 }}>
          <Tag color="gold">03</Tag>
          State 状态管理
        </Title>
        <Paragraph type="secondary">
          学习 React 中组件的状态管理，以及如何让界面响应变化
        </Paragraph>
      </header>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Card size="small" title="1. useState 基础用法">
          <Paragraph>useState 是 React 最常用的 Hook，用于在组件中存储可变状态。</Paragraph>
          <Card size="small" type="inner" title="计数器" style={{ marginTop: 12 }}>
            <BasicCounter />
          </Card>
        </Card>

        <Card size="small" title="2. 字符串状态">
          <Card size="small" type="inner" title="输入框示例" style={{ marginTop: 12 }}>
            <NameInput />
          </Card>
        </Card>

        <Card size="small" title="3. 对象状态">
          <Paragraph>当状态是对象时，更新需要使用展开运算符保留其他属性。</Paragraph>
          <Card size="small" type="inner" title="用户信息表单" style={{ marginTop: 12 }}>
            <UserForm />
          </Card>
        </Card>

        <Card size="small" title="4. 数组状态">
          <Card size="small" type="inner" title="待办事项列表" style={{ marginTop: 12 }}>
            <TodoList />
          </Card>
        </Card>

        <Card size="small" title="5. 函数式更新">
          <Paragraph>当新状态依赖旧状态时，使用函数式更新可以避免闭包问题。</Paragraph>
          <Card size="small" type="inner" title="计数器（函数式更新）" style={{ marginTop: 12 }}>
            <AdvancedCounter />
          </Card>
        </Card>

        <Card size="small" type="inner" style={{ background: '#f6ffed', borderColor: '#b7eb8f' }}>
          <Title level={5} style={{ color: '#389e0d', marginBottom: 12 }}>💡 关键知识点</Title>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>useState 返回 <Text code>[当前值, 更新函数]</Text> 的数组</li>
            <li>状态更新是异步的，多次更新会被合并</li>
            <li>对象状态更新要使用 <Text code>...</Text> 展开运算符</li>
            <li>依赖旧状态时，用函数式更新 <Text code>{'setCount((prev) => prev + 1)'}</Text></li>
          </ul>
        </Card>
      </Space>
    </Card>
  )
}