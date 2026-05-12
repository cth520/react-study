import { Card, Tag, Typography, Table, Space } from 'antd'

const { Title, Paragraph, Text } = Typography

/* ============================================
   Lesson 1: 组件基础 & JSX
   ============================================ */

function Greeting() {
  return <Title level={2}>你好，React！</Title>
}

function JSXExpressions() {
  const name = '小明'
  const age = 18

  return (
    <Space direction="vertical" size="small">
      <Text>姓名：{name}</Text>
      <Text>年龄：{age}</Text>
      <Text type="secondary">三年后：{age + 3}</Text>
    </Space>
  )
}

function ConditionalRendering({ isLoggedIn }) {
  return (
    <Text type={isLoggedIn ? 'success' : 'warning'}>
      {isLoggedIn ? '欢迎回来！' : '请登录'}
    </Text>
  )
}

function ShowScore({ score }) {
  return (
    <Space direction="vertical" size="small">
      <Text strong>成绩：{score}</Text>
      <Tag color={score >= 60 ? 'success' : 'error'}>
        {score >= 60 ? '及格！' : '需要继续努力'}
      </Tag>
    </Space>
  )
}

function ListRendering() {
  const fruits = ['苹果', '香蕉', '橙子', '葡萄']

  return (
    <ul style={{ paddingLeft: 20, margin: 0 }}>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  )
}

function ProductList() {
  const products = [
    { id: 1, name: '手机', price: 5999 },
    { id: 2, name: '电脑', price: 8999 },
    { id: 3, name: '平板', price: 3999 },
  ]

  return (
    <Table
      size="small"
      dataSource={products}
      rowKey="id"
      pagination={false}
      columns={[
        { title: '商品', dataIndex: 'name' },
        { title: '价格', dataIndex: 'price', render: (v) => `¥${v}` }
      ]}
    />
  )
}

// ==========================================
// 主页面组件
// ==========================================

export default function Lesson1_Basic() {
  return (
    <Card className="lesson-page" bordered={false}>
      <header className="lesson-header">
        <Title level={2} style={{ marginBottom: 8 }}>
          <Tag color="blue">01</Tag>
          组件基础 & JSX
        </Title>
        <Paragraph type="secondary">
          了解 React 组件的定义方式以及 JSX 语法规则
        </Paragraph>
      </header>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* 1. 组件定义 */}
        <Card size="small" title="1. 函数组件定义">
          <Paragraph>React 组件是一个返回 JSX 的 JavaScript 函数。</Paragraph>
          <Card size="small" type="inner" title="代码示例">
            <pre style={{ margin: 0, fontFamily: 'monospace' }}>
{`function Greeting() {
  return <h1>你好，React！</h1>;
}`}
            </pre>
          </Card>
          <Card size="small" type="inner" title="运行效果" style={{ marginTop: 12 }}>
            <Greeting />
          </Card>
        </Card>

        {/* 2. JSX 表达式 */}
        <Card size="small" title="2. JSX 中嵌入表达式">
          <Paragraph>使用 <Text code>{'{}'}</Text> 在 JSX 中嵌入 JavaScript 变量或表达式。</Paragraph>
          <Card size="small" type="inner" style={{ marginTop: 12 }}>
            <JSXExpressions />
          </Card>
        </Card>

        {/* 3. 条件渲染 */}
        <Card size="small" title="3. 条件渲染">
          <Paragraph>React 支持多种条件渲染方式。</Paragraph>
          <Card size="small" type="inner" title="三元运算符示例" style={{ marginTop: 12 }}>
            <Space direction="vertical" size="small">
              <div><Text strong>isLoggedIn=true:</Text> <ConditionalRendering isLoggedIn={true} /></div>
              <div><Text strong>isLoggedIn=false:</Text> <ConditionalRendering isLoggedIn={false} /></div>
            </Space>
          </Card>
          <Card size="small" type="inner" title="逻辑与示例" style={{ marginTop: 12 }}>
            <Space direction="vertical" size="small">
              <ShowScore score={85} />
              <ShowScore score={45} />
            </Space>
          </Card>
        </Card>

        {/* 4. 列表渲染 */}
        <Card size="small" title="4. 列表渲染">
          <Paragraph>使用 <Text code>map()</Text> 遍历数组，生成 JSX 列表。每个元素需要唯一 <Text code>key</Text>。</Paragraph>
          <Card size="small" type="inner" title="水果列表" style={{ marginTop: 12 }}>
            <ListRendering />
          </Card>
          <Card size="small" type="inner" title="商品列表（对象数组）" style={{ marginTop: 12 }}>
            <ProductList />
          </Card>
        </Card>

        {/* 提示框 */}
        <Card size="small" type="inner" style={{ background: '#f6ffed', borderColor: '#b7eb8f' }}>
          <Title level={5} style={{ color: '#389e0d', marginBottom: 12 }}>💡 关键知识点</Title>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>组件名必须大写开头（如 <Text code>Greeting</Text> 不是 <Text code>greeting</Text>）</li>
            <li>JSX 中 <Text code>class</Text> 要写成 <Text code>className</Text></li>
            <li>所有标签必须闭合（如 <Text code>{'<br />'}</Text>）</li>
            <li>列表渲染时 key 必须是唯一值（如 id），避免使用 index</li>
          </ul>
        </Card>
      </Space>
    </Card>
  )
}