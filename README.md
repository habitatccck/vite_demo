# Vite + React 落地页项目

这是一个使用 Vite + React + TypeScript 构建的现代化落地页项目。

## 功能特性

- 🚀 基于 Vite 的快速开发环境
- ⚛️ React 18 + TypeScript
- 📱 响应式设计，完美适配各种设备
- 🎨 现代化的 UI 设计
- 🔧 完整的组件化架构
- 📦 开箱即用的项目结构

## 项目结构

```
vite_demo/
├── public/                 # 静态资源
├── src/
│   ├── components/         # React 组件
│   │   ├── Header.tsx     # 头部导航
│   │   ├── Hero.tsx       # 英雄区域
│   │   ├── Features.tsx   # 产品特性
│   │   ├── About.tsx      # 关于我们
│   │   ├── Contact.tsx    # 联系我们
│   │   └── Footer.tsx     # 页脚
│   ├── App.tsx            # 主应用组件
│   ├── main.tsx           # 应用入口
│   └── index.css          # 全局样式
├── index.html             # HTML 模板
├── package.json           # 项目配置
├── tsconfig.json          # TypeScript 配置
└── vite.config.ts         # Vite 配置
```

## 快速开始

### 安装依赖

```bash
npm install
# 或
yarn install
```

### 启动开发服务器

```bash
npm run dev
# 或
yarn dev
```

项目将在 http://localhost:3000 启动

### 构建生产版本

```bash
npm run build
# 或
yarn build
```

### 预览生产版本

```bash
npm run preview
# 或
yarn preview
```

## 技术栈

- **构建工具**: Vite
- **前端框架**: React 18
- **开发语言**: TypeScript
- **样式**: CSS3 (原生 CSS)
- **包管理器**: npm/yarn

## 页面内容

这个落地页包含以下主要部分：

1. **头部导航** - 响应式导航栏
2. **英雄区域** - 主标题和行动号召
3. **产品特性** - 展示产品亮点
4. **关于我们** - 公司介绍
5. **联系我们** - 联系表单和信息
6. **页脚** - 链接和版权信息

## 自定义

你可以轻松地自定义这个落地页：

- 修改 `src/components/` 中的组件内容
- 更新 `src/index.css` 中的全局样式
- 替换 `public/` 中的静态资源
- 修改 `index.html` 中的页面标题和元数据

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT License
