#!/bin/bash

# ============================================
# 本地打包并上传到服务器脚本
# 在本地 Windows 机器上运行（Git Bash）
# ============================================

set -e

# 颜色
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log_info() { echo -e "${GREEN}[✓]${NC} $1"; }
log_warn() { echo -e "${YELLOW}[!]${NC} $1"; }
log_error() { echo -e "${RED}[✗]${NC} $1"; }

# 配置（请修改为您的服务器信息）
SERVER_IP="YOUR_SERVER_IP"
SERVER_USER="root"
SERVER_PATH="/root/n8n-learning-website"

echo "============================================"
echo "  打包并上传到服务器"
echo "============================================"
echo ""

# 检查配置
if [ "$SERVER_IP" = "YOUR_SERVER_IP" ]; then
    log_error "请先修改脚本中的服务器 IP 地址"
    exit 1
fi

# 获取当前目录
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

cd "$PROJECT_DIR"

# 步骤 1: 清理旧的构建文件
log_info "清理旧文件..."
rm -rf dist node_modules/.cache 2>/dev/null || true

# 步骤 2: 打包项目
log_info "打包项目..."
ARCHIVE_NAME="n8n-learning-$(date +%Y%m%d-%H%M%S).tar.gz"

tar -czf "$ARCHIVE_NAME" \
    --exclude=node_modules \
    --exclude=dist \
    --exclude=.git \
    --exclude=.vscode \
    --exclude=.idea \
    --exclude=*.log \
    --exclude=.env \
    --exclude=.env.* \
    --exclude=.manus-logs \
    .

log_info "打包完成: $ARCHIVE_NAME"

# 步骤 3: 上传到服务器
log_info "上传到服务器..."
scp "$ARCHIVE_NAME" "$SERVER_USER@$SERVER_IP:/tmp/"

if [ $? -eq 0 ]; then
    log_info "上传成功"
else
    log_error "上传失败"
    exit 1
fi

# 步骤 4: 在服务器上解压并部署
log_info "在服务器上解压..."
ssh "$SERVER_USER@$SERVER_IP" << EOF
    set -e

    # 创建目录
    mkdir -p $SERVER_PATH

    # 备份旧版本
    if [ -d "$SERVER_PATH/client" ]; then
        echo "备份旧版本..."
        tar -czf $SERVER_PATH-backup-\$(date +%Y%m%d-%H%M%S).tar.gz -C $SERVER_PATH . 2>/dev/null || true
    fi

    # 解压新版本
    echo "解压新版本..."
    tar -xzf /tmp/$ARCHIVE_NAME -C $SERVER_PATH

    # 清理临时文件
    rm /tmp/$ARCHIVE_NAME

    echo "解压完成"

    # 显示部署脚本路径
    echo ""
    echo "============================================"
    echo "文件已上传到服务器: $SERVER_PATH"
    echo "============================================"
    echo ""
    echo "接下来请运行："
    echo "  cd $SERVER_PATH"
    echo "  chmod +x deploy.sh"
    echo "  ./deploy.sh"
    echo ""
    echo "或者使用一键部署："
    echo "  cd $SERVER_PATH"
    echo "  chmod +x scripts/quick-deploy.sh"
    echo "  ./scripts/quick-deploy.sh"
    echo "============================================"
EOF

# 清理本地打包文件
log_warn "清理本地打包文件..."
rm "$ARCHIVE_NAME"

echo ""
log_info "上传完成！请登录服务器继续部署"
echo ""
echo "SSH 登录命令："
echo "  ssh $SERVER_USER@$SERVER_IP"
echo ""
