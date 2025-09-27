# 大学生心理关怀平台

一个前后端分离的大学生心理关怀平台，提供匿名倾诉和AI陪伴服务。

## 项目结构

```
psychology-platform/
├── frontend/          # 前端项目 (React + Vite + TailwindCSS)
├── backend/           # 后端项目 (Node.js + Express)
└── README.md
```

## 技术栈

### 前端
- React 18
- Vite
- TailwindCSS
- 响应式设计

### 后端
- Node.js
- Express
- CORS 支持

## 功能特性

- 🏠 首页展示平台介绍
- 📝 日记功能（待开发）
- 🧠 心理测试（待开发）
- 🌳 树洞功能（待开发）
- 👤 个人中心（待开发）

## 快速开始

### 环境要求
- Node.js 16+ 
- npm 或 yarn

### 安装依赖

#### 前端依赖
```bash
cd frontend
npm install
```

#### 后端依赖
```bash
cd backend
npm install
```

### 启动项目

#### 启动后端服务
```bash
cd backend
npm run dev
```
后端服务将在 http://localhost:5000 启动

#### 启动前端服务
```bash
cd frontend
npm run dev
```
前端服务将在 http://localhost:3000 启动

### 测试接口

访问 http://localhost:5000/api/hello 测试后端接口，应该返回：
```json
{
  "message": "Hello Psychology"
}
```

## 开发说明

- 前端使用 Vite 作为构建工具，支持热重载
- 后端使用 nodemon 实现自动重启
- 前端已配置代理，API 请求会自动转发到后端
- 使用 TailwindCSS 进行样式设计，支持响应式布局

## 后续开发计划

1. 用户认证系统
2. 日记功能实现
3. 心理测试模块
4. 树洞社区功能
5. AI 聊天陪伴
6. 数据持久化

## 许可证

MIT License

