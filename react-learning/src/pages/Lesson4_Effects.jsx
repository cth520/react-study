import { useState, useEffect, useRef } from 'react'
import { Card, Tag, Typography, Space, Button, Statistic, Switch, Skeleton, Alert } from 'antd'
import { ClockCircleOutlined, UserOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

/* ============================================
   Lesson 4: useEffect 副作用
   ============================================ */

function BasicEffect() {
  const [count, setCount] = useState(0)
  const [time, setTime] = useState(new Date().toLocaleTimeString())

  useEffect(() => {
    document.title = `计数: ${count}`
    return () => { document.title = 'React 学习' }
  }, [count])

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <Space direction="vertical" size="middle" style={{ width: '100%', alignItems: 'center' }}>
      <Space>
        <Button onClick={() => setCount(c => c - 1)}>-</Button>
        <Statistic value={count} style={{ width: 60 }} />
        <Button type="primary" onClick={() => setCount(c => c + 1)}>+</Button>
      </Space>
      <Text type="secondary">
        <ClockCircleOutlined /> {time}
      </Text>
    </Space>
  )
}

function DataFetcher({ url }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    let cancelled = false

    const fetchData = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 800))
        if (cancelled) return

        if (url.includes('error')) throw new Error('数据加载失败')

        setData({
          id: 1,
          name: '模拟数据',
          description: `从 ${url} 获取的数据内容`,
          timestamp: new Date().toISOString()
        })
        setLoading(false)
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
          setLoading(false)
        }
      }
    }

    fetchData()
    return () => { cancelled = true }
  }, [url])

  if (loading) return <Skeleton active paragraph={{ rows: 2 }} />
  if (error) return <Alert type="error" message={`错误：${error}`} showIcon />

  return (
    <Card size="small" style={{ background: '#f5f5f5' }}>
      <p><Text strong>名称：</Text>{data.name}</p>
      <p><Text type="secondary">描述：</Text>{data.description}</p>
      <p><Text type="secondary">获取时间：</Text>{data.timestamp}</p>
    </Card>
  )
}

function SubscriptionDemo() {
  const [status, setStatus] = useState('未订阅')
  const [subscriberCount, setSubscriberCount] = useState(0)
  const intervalRef = useRef(null)

  const subscribe = () => {
    setStatus('已订阅')
    intervalRef.current = setInterval(() => setSubscriberCount(c => c + 1), 2000)
  }

  const unsubscribe = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setStatus('已取消订阅')
  }

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [])

  return (
    <Space direction="vertical" size="middle">
      <Space>
        <Button type="primary" onClick={subscribe}>订阅</Button>
        <Button onClick={unsubscribe}>取消订阅</Button>
      </Space>
      <Card size="small">
        <Space direction="vertical" size="small">
          <div><Text type="secondary">状态：</Text><Tag color={status === '已订阅' ? 'success' : 'default'}>{status}</Tag></div>
          <div><Text type="secondary">订阅者：</Text><Text strong>{subscriberCount}</Text></div>
        </Space>
      </Card>
    </Space>
  )
}

function ConditionalEffect() {
  const [userId, setUserId] = useState(null)
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    if (!userId) { setUserData(null); return }
    const timer = setTimeout(() => {
      setUserData({
        id: userId,
        name: userId === '1' ? '张三' : userId === '2' ? '李四' : '未知用户',
        level: Math.floor(Math.random() * 100)
      })
    }, 500)
    return () => clearTimeout(timer)
  }, [userId])

  return (
    <Space direction="vertical" size="middle">
      <Space>
        <Button onClick={() => setUserId('1')}>张三</Button>
        <Button onClick={() => setUserId('2')}>李四</Button>
        <Button onClick={() => setUserId(null)}>清除</Button>
      </Space>
      {userData ? (
        <Card size="small">
          <Space>
            <UserOutlined /> {userData.name}
            <Text type="secondary">等级 {userData.level}</Text>
          </Space>
        </Card>
      ) : <Text type="secondary">请选择用户</Text>}
    </Space>
  )
}

// ==========================================
// 主页面组件
// ============================================

export default function Lesson4_Effects() {
  return (
    <Card className="lesson-page" bordered={false}>
      <header className="lesson-header">
        <Title level={2} style={{ marginBottom: 8 }}>
          <Tag color="cyan">04</Tag>
          useEffect 副作用
        </Title>
        <Paragraph type="secondary">
          学习如何在 React 组件中处理副作用，如数据获取、订阅、DOM 操作
        </Paragraph>
      </header>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Card size="small" title="1. 基础 useEffect">
          <Paragraph>useEffect 告诉 React 在渲染后需要执行某些操作，返回清理函数用于取消副作用。</Paragraph>
          <Card size="small" type="inner" title="文档标题更新 + 定时器" style={{ marginTop: 12 }}>
            <BasicEffect />
          </Card>
        </Card>

        <Card size="small" title="2. 数据获取">
          <Paragraph>useEffect 常用于 API 数据获取，注意处理加载状态和错误。</Paragraph>
          <Card size="small" type="inner" style={{ marginTop: 12 }}>
            <DataFetcher url="api/data" />
          </Card>
        </Card>

        <Card size="small" title="3. 订阅/取消订阅模式">
          <Paragraph>订阅外部系统时，一定要在 cleanup 函数中取消订阅，防止内存泄漏。</Paragraph>
          <Card size="small" type="inner" style={{ marginTop: 12 }}>
            <SubscriptionDemo />
          </Card>
        </Card>

        <Card size="small" title="4. 条件执行 Effect">
          <Paragraph>依赖数组控制 Effect 何时执行。空数组 <Text code>[]</Text> 只执行一次。</Paragraph>
          <Card size="small" type="inner" style={{ marginTop: 12 }}>
            <ConditionalEffect />
          </Card>
        </Card>

        <Card size="small" type="inner" style={{ background: '#f6ffed', borderColor: '#b7eb8f' }}>
          <Title level={5} style={{ color: '#389e0d', marginBottom: 12 }}>💡 关键知识点</Title>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>useEffect 在渲染后执行，不阻塞 UI 更新</li>
            <li>依赖数组为空 <Text code>[]</Text> 时，effect 只执行一次</li>
            <li>返回的清理函数在下次 effect 执行前和组件卸载时调用</li>
            <li>清理函数用于避免内存泄漏和取消不需要的操作</li>
          </ul>
        </Card>
      </Space>
    </Card>
  )
}