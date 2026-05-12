import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu } from 'antd'
import {
  HomeOutlined,
  ApiOutlined,
  ThunderboltOutlined,
  DatabaseOutlined,
  SyncOutlined,
  ToolOutlined,
} from '@ant-design/icons'
import Lesson1Basic from './pages/Lesson1_Basic'
import Lesson2Props from './pages/Lesson2_Props'
import Lesson3State from './pages/Lesson3_State'
import Lesson4Effects from './pages/Lesson4_Effects'
import Lesson5Context from './pages/Lesson5_Context'
import Lesson6Reducer from './pages/Lesson6_Reducer'
import Lesson7Hooks from './pages/Lesson7_Hooks'
import './index.css'

const lessons = [
  { key: '/', label: '组件基础 & JSX', icon: <HomeOutlined /> },
  { key: '/props', label: 'Props 传递', icon: <ApiOutlined /> },
  { key: '/state', label: 'State 状态管理', icon: <SyncOutlined /> },
  { key: '/effects', label: 'useEffect 副作用', icon: <ThunderboltOutlined /> },
  { key: '/context', label: 'Context 上下文', icon: <DatabaseOutlined /> },
  { key: '/reducer', label: 'useReducer', icon: <ToolOutlined /> },
  { key: '/hooks', label: '自定义 Hooks', icon: <SyncOutlined /> },
]

function SideMenu() {
  const navigate = useNavigate()
  const location = useLocation()

  const selectedKey = '/' + location.pathname.split('/')[1] || '/'

  return (
    <Menu
      mode="inline"
      theme="dark"
      selectedKeys={[selectedKey]}
      items={lessons}
      onClick={({ key }) => navigate(key)}
      style={{ height: '100%', borderRight: 0 }}
    />
  )
}

function App() {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: '100vh' }}>
        <Layout.Sider width={260} style={{ position: 'fixed', height: '100vh' }}>
          <div className="sidebar-header">
            <h1>React 学习</h1>
            <p>系统性掌握 React 核心概念</p>
          </div>
          <SideMenu />
        </Layout.Sider>
        <Layout style={{ marginLeft: 260 }}>
          <Layout.Content style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
            <Routes>
              <Route path="/" element={<Lesson1Basic />} />
              <Route path="/props" element={<Lesson2Props />} />
              <Route path="/state" element={<Lesson3State />} />
              <Route path="/effects" element={<Lesson4Effects />} />
              <Route path="/context" element={<Lesson5Context />} />
              <Route path="/reducer" element={<Lesson6Reducer />} />
              <Route path="/hooks" element={<Lesson7Hooks />} />
            </Routes>
          </Layout.Content>
        </Layout>
      </Layout>
    </BrowserRouter>
  )
}

export default App