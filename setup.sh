#!/bin/bash

# Todo App 自动化设置脚本
# 此脚本将帮助您快速设置开发环境

set -e  # 遇到错误立即退出

echo "🚀 Todo App 自动化设置开始..."
echo ""

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查是否在项目目录
if [ ! -f "package.json" ]; then
    echo -e "${RED}错误: 请在项目根目录运行此脚本${NC}"
    exit 1
fi

# 1. 检查 Node.js
echo "📦 步骤 1/4: 检查 Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js 已安装: $NODE_VERSION${NC}"
else
    echo -e "${YELLOW}⚠ Node.js 未安装${NC}"
    echo ""
    echo "请选择安装方式:"
    echo "1) 使用 Homebrew 安装 (推荐)"
    echo "2) 使用 nvm 安装"
    echo "3) 手动安装 (将打开浏览器)"
    echo "4) 跳过 Node.js 安装"
    echo ""
    read -p "请输入选项 (1-4): " choice
    
    case $choice in
        1)
            echo "正在检查 Homebrew..."
            if ! command -v brew &> /dev/null; then
                echo -e "${YELLOW}Homebrew 未安装,正在安装...${NC}"
                /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
            fi
            echo "正在安装 Node.js..."
            brew install node@18
            ;;
        2)
            echo "正在安装 nvm..."
            curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
            export NVM_DIR="$HOME/.nvm"
            [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
            echo "正在安装 Node.js 18..."
            nvm install 18
            nvm use 18
            ;;
        3)
            echo "正在打开 Node.js 官网..."
            open "https://nodejs.org/"
            echo -e "${YELLOW}请从网站下载并安装 Node.js,然后重新运行此脚本${NC}"
            exit 0
            ;;
        4)
            echo -e "${YELLOW}跳过 Node.js 安装${NC}"
            echo -e "${RED}注意: 没有 Node.js 将无法运行项目!${NC}"
            exit 1
            ;;
        *)
            echo -e "${RED}无效选项${NC}"
            exit 1
            ;;
    esac
fi

# 验证 Node.js 版本
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}✗ Node.js 版本过低 (需要 18+)${NC}"
    echo "请升级 Node.js 到 18 或更高版本"
    exit 1
fi

echo ""

# 2. 安装依赖
echo "📦 步骤 2/4: 安装项目依赖..."
if [ -d "node_modules" ]; then
    echo -e "${YELLOW}检测到已有 node_modules,是否重新安装? (y/n)${NC}"
    read -p "> " reinstall
    if [ "$reinstall" = "y" ] || [ "$reinstall" = "Y" ]; then
        echo "正在清理旧依赖..."
        rm -rf node_modules package-lock.json
        echo "正在安装依赖..."
        npm install
    else
        echo -e "${GREEN}✓ 跳过依赖安装${NC}"
    fi
else
    echo "正在安装依赖..."
    npm install
fi

echo ""

# 3. 检查环境变量
echo "⚙️  步骤 3/4: 检查 Firebase 配置..."
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚠ 未找到 .env 文件${NC}"
    if [ -f ".env.example" ]; then
        echo "正在创建 .env 文件..."
        cp .env.example .env
        echo -e "${GREEN}✓ .env 文件已创建${NC}"
        echo ""
        echo -e "${YELLOW}请编辑 .env 文件并填入您的 Firebase 配置:${NC}"
        echo "  1. 访问 https://console.firebase.google.com/"
        echo "  2. 创建新项目或选择现有项目"
        echo "  3. 在项目设置中获取 Web 应用配置"
        echo "  4. 将配置信息填入 .env 文件"
        echo ""
        echo "按回车键在完成配置后继续..."
        read
    else
        echo -e "${RED}✗ 未找到 .env.example 文件${NC}"
    fi
else
    echo -e "${GREEN}✓ .env 文件已存在${NC}"
    
    # 检查配置是否完整
    if grep -q "your-api-key" .env || grep -q "your-project" .env; then
        echo -e "${YELLOW}⚠ .env 文件包含占位符,请填入真实的 Firebase 配置${NC}"
    else
        echo -e "${GREEN}✓ Firebase 配置看起来已完成${NC}"
    fi
fi

echo ""

# 4. Firebase CLI 和安全规则
echo "🔥 步骤 4/4: Firebase 设置..."
if ! command -v firebase &> /dev/null; then
    echo -e "${YELLOW}⚠ Firebase CLI 未安装${NC}"
    read -p "是否安装 Firebase CLI? (y/n): " install_firebase
    if [ "$install_firebase" = "y" ] || [ "$install_firebase" = "Y" ]; then
        echo "正在安装 Firebase CLI..."
        npm install -g firebase-tools
        echo -e "${GREEN}✓ Firebase CLI 已安装${NC}"
    else
        echo -e "${YELLOW}跳过 Firebase CLI 安装${NC}"
        echo "注意: 需要 Firebase CLI 来部署安全规则"
    fi
else
    echo -e "${GREEN}✓ Firebase CLI 已安装${NC}"
fi

echo ""
echo "═══════════════════════════════════════════════════════════"
echo -e "${GREEN}✅ 设置完成!${NC}"
echo "═══════════════════════════════════════════════════════════"
echo ""
echo "📋 下一步操作:"
echo ""
echo "1. 如果还没有配置 Firebase:"
echo "   - 访问 https://console.firebase.google.com/"
echo "   - 创建项目并启用 Authentication 和 Firestore"
echo "   - 更新 .env 文件中的配置"
echo ""
echo "2. 部署 Firestore 安全规则:"
echo "   $ firebase login"
echo "   $ firebase init firestore"
echo "   $ firebase deploy --only firestore:rules"
echo ""
echo "3. 启动开发服务器:"
echo "   $ npm run dev"
echo ""
echo "4. 打开浏览器访问: http://localhost:3000"
echo ""
echo "═══════════════════════════════════════════════════════════"
echo ""
echo "🎉 祝您使用愉快!"
echo ""
