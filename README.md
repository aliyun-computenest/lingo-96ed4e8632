# 用户行为分析平台

这是一个现代化的用户行为分析平台，包含行为轨迹、转化漏斗和热力图三大核心功能模块。

## 项目结构

```
.
├── index.html                 # HTML 入口文件
├── package.json               # 项目依赖配置
├── postcss.config.js          # PostCSS 配置
├── tailwind.config.js         # Tailwind CSS 配置
├── tsconfig.json              # TypeScript 配置
├── tsconfig.node.json         # Node.js TypeScript 配置
├── vite.config.ts             # Vite 构建配置
├── src/
│   ├── main.tsx               # React 应用入口
│   ├── index.css              # 全局样式文件
│   ├── mock.json              # 模拟数据
│   ├── App.tsx                # 主应用组件
│   └── components/
│       ├── Header/            # 头部组件
│       │   └── index.tsx
│       ├── Tabs/              # 标签页组件
│       │   └── index.tsx
│       ├── BehaviorPath/      # 行为轨迹组件
│       │   └── index.tsx
│       ├── ConversionFunnel/  # 转化漏斗组件
│       │   └── index.tsx
│       └── Heatmap/           # 热力图组件
│           └── index.tsx
```

## 功能介绍

### 1. 行为轨迹 (Behavior Path)
- 显示用户的页面访问路径
- 展示每个页面的停留时间和访问时间
- 清晰的时间线展示用户行为流程

### 2. 转化漏斗 (Conversion Funnel)
- 可视化展示用户转化过程
- 显示各阶段的用户数量和转化率
- 结合图表和数据表格双重展示

### 3. 热力图 (Heatmap)
- 可视化用户点击热点区域
- 使用渐变色彩表示点击密度
- 模拟真实网页布局展示点击分布

## 技术栈

- React 18 with TypeScript
- Vite 构建工具
- Tailwind CSS 样式框架
- Recharts 图表库
- Lucide React 图标库

## 安装和运行

```bash
pnpm install
pnpm run dev
```

访问 http://localhost:5173 查看应用