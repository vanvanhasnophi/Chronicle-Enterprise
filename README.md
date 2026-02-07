# Chronicle-Enterprise

一个基于 Vue 3 的企业展示网站，包含前台展示和后台管理系统。

## 功能特性

### 前台展示
- 🏠 **首页**: 展示公司介绍和核心优势
- 📦 **产品展示**: 展示所有产品信息
- 📞 **联系我们**: 显示公司联系信息和在线留言表单

### 后台管理系统
- 🔐 **登录认证**: 安全的管理员登录
- 📊 **控制台**: 实时查看网站统计数据
- ✏️ **产品管理**: 添加、编辑、删除产品（支持标题、图片、简介）
- 📝 **联系信息管理**: 编辑公司联系信息
- 📈 **流量统计**: 显示访问量、页面浏览量等简单流量信息

## 技术栈

- **前端框架**: Vue 3
- **构建工具**: Vite
- **UI 框架**: Element Plus (后台) + 自定义样式 (前台)
- **路由**: Vue Router
- **状态管理**: Pinia
- **数据存储**: LocalStorage

## 快速开始

### 安装依赖

```bash
cd chronicle-website
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5173 查看前台页面

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 后台管理登录

- **用户名**: `admin`
- **密码**: `admin123`
- **访问地址**: http://localhost:5173/admin/login

## 项目结构

```
chronicle-website/
├── src/
│   ├── components/          # 组件
│   │   ├── frontend/       # 前台组件
│   │   └── admin/          # 后台组件
│   ├── views/              # 页面视图
│   │   ├── Home.vue        # 首页
│   │   ├── Products.vue    # 产品展示页
│   │   ├── Contact.vue     # 联系我们页
│   │   └── admin/          # 后台管理页面
│   ├── router/             # 路由配置
│   ├── stores/             # 状态管理
│   ├── App.vue             # 根组件
│   └── main.js             # 入口文件
├── public/                 # 静态资源
├── index.html             # HTML 模板
├── vite.config.js         # Vite 配置
└── package.json           # 项目依赖

```

## 功能说明

### 数据持久化
所有数据（产品、联系信息、流量统计）都存储在浏览器的 LocalStorage 中，刷新页面后数据不会丢失。

### 产品管理
- 支持添加、编辑、删除产品
- 每个产品包含：标题、图片链接、产品简介
- 修改后实时反映在前台展示页

### 流量统计
- 自动记录每次页面访问
- 统计总访问量、今日访问量、页面浏览量
- 显示最近访问记录和页面访问分布

## License

MIT License

