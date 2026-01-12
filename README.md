# Todo App - 简洁高效的任务管理应用

一款基于 React + TypeScript + Firebase 构建的现代化 Todo 应用,专注于提供简洁、无干扰的任务管理体验。

## ✨ 核心功能

- ✅ 任务 CRUD 操作(创建、读取、更新、删除)
- 📅 任务截止日期和优先级设置(高/中/低)
- 🏷️ 分类标签管理(工作/个人/购物)
- 📝 一层子任务支持
- 📊 多视图展示(今日待办、即将到期、已完成)
- 🔄 实时数据同步(多设备支持)
- 📱 响应式设计(适配桌面/平板/移动端)
- 🔐 用户认证(邮箱登录 + Google 登录)
- 💾 离线持久化支持

## 🛠️ 技术栈

### 前端
- **React 18+** - UI 框架
- **TypeScript** - 类型系统
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **React Router** - 路由管理
- **React Context + Hooks** - 状态管理

### 后端
- **Firebase Authentication** - 用户认证
- **Firestore** - 实时数据库
- **Firebase Hosting** - 应用托管

## 📋 前置要求

在开始之前,请确保您的系统已安装以下工具:

- **Node.js 18+** (推荐使用 LTS 版本)
- **npm** 或 **yarn** 包管理器
- **Git** 版本控制工具
- 一个 **Firebase 账户** (免费即可)

### 安装 Node.js

如果您的系统还没有安装 Node.js,请按照以下方式安装:

#### macOS

使用 Homebrew 安装:

```bash
# 1. 安装 Homebrew (如果还没有安装)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 2. 安装 Node.js
brew install node@18

# 3. 验证安装
node --version
npm --version
```

或者直接从官网下载: https://nodejs.org/

#### Windows

从官网下载安装包: https://nodejs.org/

#### Linux

```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 验证安装
node --version
npm --version
```

## 🚀 快速开始

### 1. 克隆项目(或使用现有项目)

```bash
cd /Users/malizhen/Documents/Code/todo-app
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置 Firebase

#### 3.1 创建 Firebase 项目

1. 访问 [Firebase Console](https://console.firebase.google.com/)
2. 点击 "添加项目" 创建新项目
3. 输入项目名称(例如: todo-app)
4. 关闭 Google Analytics (可选)
5. 点击 "创建项目"

#### 3.2 启用 Authentication

1. 在 Firebase Console 左侧菜单,点击 "Authentication"
2. 点击 "开始使用"
3. 在 "Sign-in method" 标签页,启用以下登录方式:
   - **Email/Password** (必需)
   - **Google** (可选,建议启用)

#### 3.3 创建 Firestore 数据库

1. 在左侧菜单点击 "Firestore Database"
2. 点击 "创建数据库"
3. 选择 "以测试模式启动" (稍后会配置安全规则)
4. 选择数据库位置(建议选择离用户最近的区域,如 asia-east1)
5. 点击 "启用"

#### 3.4 获取 Firebase 配置

1. 在 Firebase Console,点击项目设置(齿轮图标)
2. 滚动到 "您的应用" 部分
3. 点击 Web 图标 (</>) 添加应用
4. 注册应用名称(例如: todo-web)
5. 复制 Firebase SDK 配置信息

#### 3.5 配置环境变量

1. 复制环境变量模板:

```bash
cp .env.example .env
```

2. 打开 `.env` 文件,填入 Firebase 配置信息:

```env
VITE_FIREBASE_API_KEY=你的API密钥
VITE_FIREBASE_AUTH_DOMAIN=你的项目ID.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=你的项目ID
VITE_FIREBASE_STORAGE_BUCKET=你的项目ID.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=你的发送者ID
VITE_FIREBASE_APP_ID=你的应用ID
```

#### 3.6 部署 Firestore 安全规则

```bash
# 安装 Firebase CLI
npm install -g firebase-tools

# 登录 Firebase
firebase login

# 初始化 Firebase 项目
firebase init firestore

# 选择现有项目,使用默认配置文件名(firestore.rules)

# 部署安全规则
firebase deploy --only firestore:rules
```

### 4. 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 启动。

### 5. 首次使用

1. 在浏览器中打开应用
2. 点击 "注册" 创建新账户
3. 输入邮箱和密码(密码至少 8 位)
4. 登录成功后,系统会自动创建默认分类:
   - 💼 工作 (蓝色)
   - 👤 个人 (绿色)
   - 🛒 购物 (橙色)
5. 开始创建您的第一个任务!

## 📁 项目结构

```
todo-app/
├── public/                 # 静态资源
├── src/
│   ├── components/        # React 组件
│   │   ├── auth/         # 认证相关组件
│   │   ├── layout/       # 布局组件
│   │   └── task/         # 任务相关组件
│   ├── contexts/         # React Context
│   │   ├── AuthContext.tsx    # 认证上下文
│   │   └── TaskContext.tsx    # 任务管理上下文
│   ├── services/         # 服务层
│   │   ├── firebase.ts   # Firebase 初始化
│   │   ├── auth.ts       # 认证服务
│   │   └── tasks.ts      # 任务服务
│   ├── types/            # TypeScript 类型定义
│   ├── pages/            # 页面组件
│   ├── utils/            # 工具函数
│   ├── App.tsx           # 应用根组件
│   ├── main.tsx          # 应用入口
│   └── index.css         # 全局样式
├── firestore.rules       # Firestore 安全规则
├── package.json          # 项目依赖
├── tsconfig.json         # TypeScript 配置
├── vite.config.ts        # Vite 配置
└── tailwind.config.js    # Tailwind 配置
```

## 📝 可用脚本

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 运行 ESLint 检查
npm run lint
```

## 🎯 使用指南

### 任务管理

- **创建任务**: 点击顶部 "+" 按钮或使用快捷键 `N`
- **编辑任务**: 点击任务卡片进入详情
- **标记完成**: 点击任务前的复选框
- **删除任务**: 在任务详情中点击删除按钮

### 视图切换

- **今日待办**: 显示截止日期在今天或之前的未完成任务
- **即将到期**: 显示未来 7 天内到期的任务
- **分类视图**: 按分类查看任务
- **已完成**: 查看已完成的任务

### 子任务

1. 打开任务详情
2. 点击 "添加子任务"
3. 输入子任务标题
4. 父任务会显示子任务进度

### 键盘快捷键

- `N` - 创建新任务
- `Esc` - 关闭任务详情
- `/` - 聚焦搜索框
- `Ctrl/Cmd + Enter` - 保存并关闭

## 🔧 故障排除

### 常见问题

1. **无法连接到 Firebase**
   - 检查 `.env` 文件配置是否正确
   - 确认 Firebase 项目已启用 Authentication 和 Firestore
   - 查看浏览器控制台错误信息

2. **安全规则报错**
   - 确认已部署 `firestore.rules` 文件
   - 检查用户是否已登录
   - 验证规则配置是否正确

3. **数据不同步**
   - 检查网络连接
   - 确认 Firestore 离线持久化是否启用
   - 查看浏览器控制台日志

4. **构建失败**
   - 删除 `node_modules` 和 `package-lock.json`
   - 重新运行 `npm install`
   - 确保 Node.js 版本 >= 18

### 开发环境问题

如果遇到 TypeScript 错误但功能正常,可能是因为:
- IDE 缓存问题 → 重启 IDE
- TypeScript 版本问题 → 确认使用项目本地的 TypeScript

## 🚢 部署到生产环境

### 部署到 Firebase Hosting

```bash
# 1. 构建生产版本
npm run build

# 2. 初始化 Firebase Hosting
firebase init hosting

# 选择:
# - 使用现有项目
# - Public directory: dist
# - Configure as SPA: Yes
# - GitHub Actions: No (可选)

# 3. 部署
firebase deploy --only hosting
```

### 部署到其他平台

构建后的文件在 `dist/` 目录,可以部署到:
- Vercel
- Netlify
- GitHub Pages
- 任何支持静态网站的托管服务

## 📊 性能优化建议

1. **Firestore 查询优化**
   - 创建复合索引(首次查询时 Firebase 会提示)
   - 使用分页加载大量任务

2. **离线体验**
   - 已启用 Firestore 离线持久化
   - 离线时数据会自动缓存

3. **加载优化**
   - 使用 React.lazy 懒加载路由组件
   - 图标使用 SVG 格式

## 📄 许可证

本项目仅供学习和参考使用。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request!

## 📮 联系方式

如有问题或建议,请通过以下方式联系:
- 创建 GitHub Issue
- 发送邮件至项目维护者

## 🙏 致谢

本项目设计参考了以下优秀应用的体验:
- Things 3
- Todoist
- Microsoft To Do

---

**祝您使用愉快!** 🎉
