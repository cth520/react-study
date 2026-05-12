import { Card, Tag, Typography, Space, Input, Button, Avatar, Badge, Progress, Divider } from 'antd'

const { Title, Paragraph, Text } = Typography

/* ============================================
   Lesson 2: Props 传递
   ============================================ */

function UserCard({ name, age, city }) {
  return (
    <Card size="small" style={{ width: 300 }}>
      <Space>
        <Avatar style={{ background: '#1677ff' }}>{name[0]}</Avatar>
        <div>
          <Text strong>{name}</Text>
          <br />
          <Text type="secondary" style={{ fontSize: 12 }}>{age}岁 · {city}</Text>
        </div>
      </Space>
    </Card>
  )
}

function Badge_demo({ text, color = '#1677ff' }) {
  return (
    <Tag color={color} style={{ borderRadius: 12 }}>
      {text}
    </Tag>
  )
}

function Card_demo({ title, children }) {
  return (
    <Card title={title} style={{ marginBottom: 16 }}>
      {children}
    </Card>
  )
}

function ProgressBar({ value, max = 100 }) {
  const percentage = Math.min((value / max) * 100, 100)
  return (
    <div style={{ width: '100%', maxWidth: 300 }}>
      <Progress percent={percentage} size="small" />
      <Text type="secondary" style={{ fontSize: 12 }}>{value} / {max} ({Math.round(percentage)}%)</Text>
    </div>
  )
}

function ProfileSection({ user, isOnline }) {
  return (
    <Space>
      <Badge dot={isOnline} offset={[-5, 5]} color="green">
        <Avatar size={48} style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
          {user.name[0]}
        </Avatar>
      </Badge>
      <div>
        <Space>
          <Text strong>{user.name}</Text>
          {isOnline && <Tag color="success">在线</Tag>}
        </Space>
        <br />
        <Text type="secondary" style={{ fontSize: 12 }}>{user.title}</Text>
      </div>
    </Space>
  )
}

// ==========================================
// 主页面组件
// ==========================================

export default function Lesson2_Props() {
  const users = [
    { name: '张三', age: 25, city: '北京' },
    { name: '李四', age: 30, city: '上海' },
    { name: '王五', age: 28, city: '深圳' },
  ]

  const currentUser = { name: '小明', title: '前端工程师' }

  return (
    <Card className="lesson-page" bordered={false}>
      <header className="lesson-header">
        <Title level={2} style={{ marginBottom: 8 }}>
          <Tag color="magenta">02</Tag>
          Props 传递
        </Title>
        <Paragraph type="secondary">
          学习 React 中父子组件之间的数据传递方式
        </Paragraph>
      </header>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* 1. 基础 Props */}
        <Card size="small" title="1. 基础 Props 传递">
          <Paragraph>Props 是组件的配置参数，从父组件传递给子组件。</Paragraph>
          <Card size="small" type="inner" title="代码示例">
            <pre style={{ margin: 0, fontFamily: 'monospace' }}>
{`// 父组件传递 props
<UserCard name="张三" age={25} city="北京" />

// 子组件接收 props
function UserCard({ name, age, city }) {
  return <div>{name} - {age}</div>
}`}
            </pre>
          </Card>
          <Card size="small" type="inner" title="用户列表" style={{ marginTop: 12 }}>
            <Space direction="vertical" size="small">
              {users.map((user, index) => (
                <UserCard key={index} {...user} />
              ))}
            </Space>
          </Card>
        </Card>

        {/* 2. 默认 Props */}
        <Card size="small" title="2. 默认 Props">
          <Paragraph>在参数解构时给默认值，如果父组件没传就使用默认值。</Paragraph>
          <Card size="small" type="inner" title="徽章组件" style={{ marginTop: 12 }}>
            <Space>
              <Badge_demo text="默认" />
              <Badge_demo text="成功" color="green" />
              <Badge_demo text="警告" color="orange" />
              <Badge_demo text="错误" color="red" />
            </Space>
          </Card>
        </Card>

        {/* 3. children 属性 */}
        <Card size="small" title="3. children 属性">
          <Paragraph>特殊 props，用于传递组件标签之间的内容。</Paragraph>
          <Card size="small" type="inner" style={{ marginTop: 12 }}>
            <Card_demo title="个人信息卡片">
              <Paragraph>这是 Card 组件的子内容，通过 children 属性传递。</Paragraph>
              <Button type="primary">查看详情</Button>
            </Card_demo>
          </Card>
        </Card>

        {/* 4. 进度条 */}
        <Card size="small" title="4. Props 进阶：传递数字">
          <Card size="small" type="inner" style={{ marginTop: 12 }}>
            <Space direction="vertical" size="middle">
              <ProgressBar value={75} max={100} />
              <ProgressBar value={45} max={100} />
              <ProgressBar value={90} max={100} />
            </Space>
          </Card>
        </Card>

        {/* 5. Profile Section */}
        <Card size="small" title="5. Props 进阶：传递对象">
          <Card size="small" type="inner" style={{ marginTop: 12 }}>
            <ProfileSection user={currentUser} isOnline={true} />
          </Card>
        </Card>

        {/* 提示框 */}
        <Card size="small" type="inner" style={{ background: '#f6ffed', borderColor: '#b7eb8f' }}>
          <Title level={5} style={{ color: '#389e0d', marginBottom: 12 }}>💡 关键知识点</Title>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>Props 是只读的，组件不应修改 props</li>
            <li>传递函数 props 可以实现子组件向父组件通信</li>
            <li>使用 <Text code>...</Text> 展开运算符可以便捷传递对象所有属性</li>
            <li>children 是特殊的 props，表示组件标签之间的内容</li>
          </ul>
        </Card>
      </Space>
    </Card>
  )
}