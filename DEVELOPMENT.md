# Todo App 开发指南

## 📌 当前项目状态

由于您的系统当前**未安装 Node.js**,项目结构已经完整创建,但还需要完成以下步骤才能运行:

### ✅ 已完成

1. ✅ 项目目录结构创建完成
2. ✅ 配置文件已创建:
   - `package.json` - 项目依赖配置
   - `tsconfig.json` - TypeScript 配置
   - `vite.config.ts` - Vite 构建配置
   - `tailwind.config.js` - Tailwind CSS 配置
   - `firestore.rules` - Firestore 安全规则
3. ✅ 核心源代码文件已创建:
   - 类型定义 (`src/types/index.ts`)
   - Firebase 配置 (`src/services/firebase.ts`)
   - 认证服务 (`src/services/auth.ts`)
   - 任务服务 (`src/services/tasks.ts`)
   - Context (`src/contexts/AuthContext.tsx`, `TaskContext.tsx`)
   - 主应用文件 (`src/App.tsx`, `src/main.tsx`)
4. ✅ 文档已创建:
   - `README.md` - 完整使用指南
   - `.env.example` - 环境变量模板
   - `.gitignore` - Git 忽略规则

### ⏳ 待完成

#### 第一阶段: 环境设置(必需)

1. **安装 Node.js**
   
   在 macOS 上使用 Homebrew:
   ```bash
   # 安装 Homebrew
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   
   # 安装 Node.js 18
   brew install node@18
   
   # 验证安装
   node --version  # 应显示 v18.x.x
   npm --version   # 应显示 9.x.x 或更高
   ```

2. **安装项目依赖**
   
   ```bash
   cd /Users/malizhen/Documents/Code/todo-app
   npm install
   ```

3. **配置 Firebase**
   
   按照 README.md 中的 "配置 Firebase" 部分操作:
   - 创建 Firebase 项目
   - 启用 Authentication (Email/Password 和 Google)
   - 创建 Firestore 数据库
   - 复制配置信息到 `.env` 文件

#### 第二阶段: 组件开发(需要完成)

以下组件文件还需要创建:

**认证组件** (`src/pages/`)
- [ ] `LoginPage.tsx` - 登录页面
- [ ] `RegisterPage.tsx` - 注册页面

**布局组件** (`src/components/layout/`)
- [ ] `MainLayout.tsx` - 主布局
- [ ] `Sidebar.tsx` - 侧边栏导航

**任务组件** (`src/components/task/`)
- [ ] `TaskList.tsx` - 任务列表
- [ ] `TaskItem.tsx` - 任务卡片
- [ ] `TaskForm.tsx` - 任务表单
- [ ] `QuickAddTask.tsx` - 快速添加输入框

**工具函数** (`src/utils/`)
- [ ] `dateUtils.ts` - 日期处理工具
- [ ] `taskUtils.ts` - 任务筛选和排序工具

## 🔨 开发流程

### 安装 Node.js 后的下一步

1. **安装依赖**
   ```bash
   cd /Users/malizhen/Documents/Code/todo-app
   npm install
   ```

2. **配置 Firebase**
   - 访问 https://console.firebase.google.com/
   - 创建新项目
   - 复制 `.env.example` 为 `.env`
   - 填入 Firebase 配置信息

3. **创建缺失的组件**
   
   从最基础的开始:
   
   **a. 认证页面**
   ```bash
   # 创建登录页面
   touch src/pages/LoginPage.tsx
   
   # 创建注册页面
   touch src/pages/RegisterPage.tsx
   ```

   **b. 主布局**
   ```bash
   touch src/components/layout/MainLayout.tsx
   touch src/components/layout/Sidebar.tsx
   ```

   **c. 任务组件**
   ```bash
   touch src/components/task/TaskList.tsx
   touch src/components/task/TaskItem.tsx
   touch src/components/task/TaskForm.tsx
   touch src/components/task/QuickAddTask.tsx
   ```

4. **启动开发服务器**
   ```bash
   npm run dev
   ```

## 📝 组件开发参考

### 示例: LoginPage.tsx

```typescript
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setError('');
      setLoading(true);
      await signIn(email, password);
      navigate('/');
    } catch (err) {
      setError('登录失败,请检查邮箱和密码');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setError('');
      await signInWithGoogle();
      navigate('/');
    } catch (err) {
      setError('Google 登录失败');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
        <div>
          <h2 className="text-3xl font-bold text-center">Todo App</h2>
          <p className="mt-2 text-center text-gray-600">登录您的账户</p>
        </div>
        
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded">{error}</div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              邮箱
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">
              密码
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
          >
            {loading ? '登录中...' : '登录'}
          </button>
        </form>
        
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">或</span>
          </div>
        </div>
        
        <button
          onClick={handleGoogleSignIn}
          className="w-full py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50"
        >
          使用 Google 登录
        </button>
        
        <p className="text-center text-sm text-gray-600">
          还没有账户?{' '}
          <Link to="/register" className="text-primary-600 hover:text-primary-700">
            立即注册
          </Link>
        </p>
      </div>
    </div>
  );
}
```

### 组件开发优先级

按照以下顺序开发,可以快速看到效果:

1. **LoginPage.tsx** - 登录页面(最优先)
2. **RegisterPage.tsx** - 注册页面
3. **MainLayout.tsx** - 主布局框架
4. **Sidebar.tsx** - 侧边栏导航
5. **QuickAddTask.tsx** - 快速添加任务
6. **TaskList.tsx** - 任务列表
7. **TaskItem.tsx** - 任务卡片
8. **TaskForm.tsx** - 任务编辑表单

## 🐛 常见问题解决

### TypeScript 错误

当前项目中的 TypeScript 错误(如 "找不到模块 react")是因为还没有运行 `npm install`。安装依赖后这些错误会自动消失。

### import.meta.env 类型错误

已通过 `src/vite-env.d.ts` 文件解决,定义了所有环境变量类型。

### Firebase 配置错误

确保 `.env` 文件中的所有变量都以 `VITE_` 开头,这是 Vite 的要求。

## 📚 推荐学习资源

### React + TypeScript
- [React 官方文档](https://react.dev)
- [TypeScript 官方手册](https://www.typescriptlang.org/docs/)

### Firebase
- [Firebase 官方文档](https://firebase.google.com/docs)
- [Firestore 数据建模最佳实践](https://firebase.google.com/docs/firestore/data-model)

### Tailwind CSS
- [Tailwind CSS 文档](https://tailwindcss.com/docs)

## 🎯 开发里程碑

### MVP (最小可行产品)
- [ ] 用户可以注册和登录
- [ ] 创建和查看任务
- [ ] 标记任务完成
- [ ] 按视图筛选任务

### 增强功能
- [ ] 子任务支持
- [ ] 拖拽排序
- [ ] 任务搜索
- [ ] 离线支持优化

### 高级功能
- [ ] 任务统计
- [ ] 数据导出
- [ ] 自定义分类
- [ ] 推送通知

## 📞 获取帮助

如果在开发过程中遇到问题:

1. 查看浏览器控制台的错误信息
2. 检查 Firebase Console 的日志
3. 参考 README.md 中的故障排除部分
4. 查看 Firebase 官方文档

## 🚀 下一步行动

1. **立即**: 安装 Node.js
2. **然后**: 运行 `npm install`
3. **接着**: 配置 Firebase
4. **最后**: 开始创建组件

祝开发顺利! 🎉
