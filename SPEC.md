# React 学习项目规格

## 项目概述
- **项目名称**: react-learning
- **类型**: React 教学演示项目
- **核心功能**: 系统展示 React 核心概念，从基础到进阶
- **学习目标**: 组件、Props、State、生命周期/Effects、Context、useReducer、自定义Hooks

## 技术栈
- Vite + React 18
- React Router v6
- CSS Modules（保持样式隔离）

## 目录结构

```
src/
├── components/          # 基础组件示例
│   ├── Lesson1_Basic/   # 第一课：组件基础 & JSX
│   ├── Lesson2_Props/   # 第二课：Props 传递
│   ├── Lesson3_State/   # 第三课：State 与 setState
│   ├── Lesson4_Effects/ # 第四课：useEffect 副作用
│   ├── Lesson5_Context/ # 第五课：Context 上下文
│   ├── Lesson6_Reducer/ # 第六课：useReducer 状态管理
│   └── Lesson7_Hooks/   # 第七课：自定义 Hooks
├── pages/               # 页面
├── styles/              # 全局样式
└── App.jsx              # 主应用
```

## 课程内容

### Lesson 1: 组件基础 & JSX
- 函数组件定义
- JSX 语法规则
- 条件渲染
- 列表渲染

### Lesson 2: Props
- 父子组件传值
- Props 类型验证
- 默认 Props
- children 属性

### Lesson 3: State
- useState 基础
- 多个状态
- 状态更新函数
- 状态提升

### Lesson 4: useEffect
- 副作用概念
- 依赖数组
- 清理函数
- 条件执行

### Lesson 5: Context
- 创建 Context
- Provider 提供者
- Consumer 消费者
- useContext Hook

### Lesson 6: useReducer
- reducer 函数设计
- dispatch 派发
- 复杂状态逻辑
- reducer 分离

### Lesson 7: 自定义 Hooks
- Hook 提取模式
- useWindowSize 示例
- useFetch 数据请求
- useLocalStorage 持久化

## 视觉风格
- 简洁教育风格
- 每个课程模块用不同颜色标识
- 代码注释详细
- 左侧导航 + 右侧内容区
