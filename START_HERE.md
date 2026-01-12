# 🚀 快速启动指南

## 一键安装

项目已经准备就绪!只需运行自动化脚本即可完成所有设置:

```bash
cd /Users/malizhen/Documents/Code/todo-app
./setup.sh
```

脚本将自动帮您:
1. ✅ 检查并安装 Node.js
2. ✅ 安装项目依赖
3. ✅ 创建 .env 配置文件
4. ✅ 安装 Firebase CLI

## 手动安装

如果您更喜欢手动操作,按照以下步骤:

### 步骤 1: 安装 Node.js (二选一)

**选项 A: 使用 nvm (推荐)**
```bash
# 安装 nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# 重启终端后安装 Node.js
nvm install 18
nvm use 18
```

**选项 B: 从官网下载**
访问 https://nodejs.org/ 下载并安装 LTS 版本

### 步骤 2: 安装依赖

```bash
cd /Users/malizhen/Documents/Code/todo-app
npm install
```

### 步骤 3: 配置 Firebase

1. 访问 https://console.firebase.google.com/
2. 创建新项目
3. 启用 Authentication (Email/Password + Google)
4. 创建 Firestore 数据库(测试模式)
5. 获取 Web 应用配置

6. 创建 .env 文件:
```bash
cp .env.example .env
```

7. 编辑 .env 文件,填入 Firebase 配置

### 步骤 4: 启动应用

```bash
npm run dev
```

应用将在 http://localhost:3000 启动!

## 🎯 功能特性

✅ **完整实现**
- 用户认证(邮箱 + Google 登录)
- 任务 CRUD 操作
- 优先级管理(高/中/低)
- 分类管理(工作/个人/购物)
- 子任务支持
- 今日待办视图
- 即将到期提醒
- 已完成任务归档
- 实时同步
- 离线支持
- 响应式设计

## 📚 更多文档

- `QUICKSTART_EXECUTION.md` - 详细的执行报告
- `README.md` - 完整的使用说明
- `DEVELOPMENT.md` - 开发指南
- `PROJECT_STATUS.md` - 项目状态

## ⚠️ 常见问题

**Q: Node.js 安装失败?**
A: 尝试使用 nvm 安装,或从官网手动下载安装包

**Q: npm install 报错?**
A: 确保 Node.js 版本 >= 18,或删除 node_modules 后重试

**Q: Firebase 配置错误?**
A: 检查 .env 文件是否正确填写,确认 Firebase 项目已启用所需服务

**Q: 启动后页面空白?**
A: 打开浏览器控制台查看错误信息,通常是 Firebase 配置问题

## 💡 提示

- 首次启动需要创建 Firebase 账户和项目
- 建议使用 Chrome 浏览器以获得最佳体验
- 开发模式下修改代码会自动热更新

---

**准备好了吗? 运行 `./setup.sh` 开始吧!** 🎉
