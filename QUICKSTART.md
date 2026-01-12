# ⚡ 快速开始指南

这是一个简化版的快速开始指南,帮助您快速上手 Todo App 项目。

## 🚨 重要提示

**当前系统未安装 Node.js,需要先安装才能继续开发。**

## 📋 前置要求检查

打开终端,运行以下命令检查:

```bash
node --version
npm --version
```

如果提示 "command not found",需要先安装 Node.js。

## 1️⃣ 安装 Node.js (仅首次需要)

### macOS 用户

**方法 1: 使用 Homebrew (推荐)**
```bash
# 安装 Homebrew (如果还没有)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 安装 Node.js 18
brew install node@18

# 验证安装
node --version  # 应显示 v18.x.x
npm --version   # 应显示 9.x.x+
```

**方法 2: 从官网下载**
访问 https://nodejs.org/ 下载 LTS 版本

### Windows 用户
访问 https://nodejs.org/ 下载 LTS 版本安装包

### Linux 用户
```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

## 2️⃣ 安装项目依赖

```bash
cd /Users/malizhen/Documents/Code/todo-app
npm install
```

这将安装所有必需的依赖包(React, Firebase, Tailwind CSS 等)。
预计耗时: 2-3 分钟

## 3️⃣ 配置 Firebase

### 步骤 A: 创建 Firebase 项目

1. 访问 https://console.firebase.google.com/
2. 点击 "添加项目"
3. 输入项目名称: `todo-app` (或任意名称)
4. 关闭 Google Analytics (可选)
5. 点击 "创建项目"

### 步骤 B: 启用 Authentication

1. 在 Firebase Console 左侧菜单,点击 "Authentication"
2. 点击 "开始使用"
3. 在 "Sign-in method" 标签页,启用:
   - ✅ **Email/Password** (必需)
   - ✅ **Google** (推荐,可选)

### 步骤 C: 创建 Firestore 数据库

1. 在左侧菜单点击 "Firestore Database"
2. 点击 "创建数据库"
3. 选择 "以测试模式启动"
4. 选择位置: `asia-east1` (或离您最近的位置)
5. 点击 "启用"

### 步骤 D: 获取配置信息

1. 点击项目设置(齿轮图标)
2. 滚动到 "您的应用" 部分
3. 点击 Web 图标 `</>` 添加应用
4. 注册应用名称: `todo-web`
5. 复制 Firebase SDK 配置信息

### 步骤 E: 配置环境变量

```bash
# 复制环境变量模板
cp .env.example .env

# 编辑 .env 文件,填入 Firebase 配置
# 使用任意文本编辑器打开 .env
```

`.env` 文件内容示例:
```env
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:xxxxxxxxxxxxx
```

### 步骤 F: 部署 Firestore 安全规则

```bash
# 安装 Firebase CLI (全局安装,仅首次需要)
npm install -g firebase-tools

# 登录 Firebase
firebase login

# 初始化 Firestore
firebase init firestore
# 选择: 使用现有项目
# 选择: 您刚创建的项目
# Firestore Rules: firestore.rules (默认)
# Firestore Indexes: 按 Enter (默认)

# 部署安全规则
firebase deploy --only firestore:rules
```

## 4️⃣ 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 启动!

## 5️⃣ 首次使用

1. 浏览器会自动打开 http://localhost:3000
2. 点击 "注册" 创建新账户
3. 输入邮箱和密码(至少 8 位)
4. 登录成功后开始使用!

## 📝 常用命令

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 运行代码检查
npm run lint
```

## 🐛 遇到问题?

### 问题 1: npm install 失败
```bash
# 删除旧的依赖和锁文件
rm -rf node_modules package-lock.json

# 重新安装
npm install
```

### 问题 2: Firebase 连接失败
- 检查 `.env` 文件配置是否正确
- 确认 Firebase 项目已启用 Authentication 和 Firestore
- 查看浏览器控制台的错误信息

### 问题 3: 端口 3000 被占用
```bash
# 使用其他端口启动
npm run dev -- --port 3001
```

### 问题 4: TypeScript 错误
- 安装依赖后错误会自动消失
- 重启 VSCode 或编辑器
- 删除 `node_modules` 并重新安装

## 📚 更多信息

- **完整文档**: 查看 `README.md`
- **开发指南**: 查看 `DEVELOPMENT.md`
- **项目状态**: 查看 `PROJECT_STATUS.md`
- **交付说明**: 查看 `DELIVERY.md`

## 🎯 下一步

项目启动后,您可以:

1. ✅ 注册并登录
2. ✅ 创建第一个任务
3. ✅ 体验任务管理功能
4. 📝 开始开发 UI 组件(如果需要)

## 🆘 获取帮助

- 查看浏览器控制台的错误信息
- 查看 Firebase Console 的日志
- 参考项目文档中的故障排除部分

---

**祝您开发顺利!** 🚀

如有问题,请查看详细文档或在项目中提交 Issue。
