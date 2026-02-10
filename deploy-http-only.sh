#!/bin/bash

# ============================================
# HTTP 快速部署脚本（不配置 SSL）
# 先部署 HTTP，后续再添加 HTTPS
# ============================================

set -e

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

log_info() { echo -e "${GREEN}[✓]${NC} $1"; }
log_warn() { echo -e "${YELLOW}[!]${NC} $1"; }
log_step() { echo -e "${BLUE}[→]${NC} $1"; }

echo "============================================"
echo "  n8n AI Bootcamp - HTTP 快速部署"
echo "============================================"
echo ""

# 获取服务器 IP
SERVER_IP=$(curl -s ifconfig.me || curl -s icanhazip.com || echo "无法获取")

log_step "步骤 1/3: 构建并启动 Docker 容器..."

# 停止旧容器
if docker ps -a | grep -q "n8n-learning-website"; then
    log_warn "停止旧容器..."
    docker-compose down 2>/dev/null || docker compose down 2>/dev/null || true
fi

# 检查必要文件
if [ ! -f "pnpm-lock.yaml" ]; then
    log_error "pnpm-lock.yaml 文件不存在，请确保完整克隆了仓库"
    exit 1
fi

# 构建并启动（兼容新旧版本的 docker-compose）
log_info "构建 Docker 镜像..."
if docker compose version &> /dev/null; then
    # Docker Compose V2
    docker compose build
else
    # Docker Compose V1
    docker-compose build
fi

log_info "启动容器..."
if docker compose version &> /dev/null; then
    docker compose up -d
else
    docker-compose up -d
fi

# 等待启动
sleep 5

# 检查容器状态
if docker ps | grep -q "n8n-learning-website"; then
    log_info "容器启动成功"
else
    log_error "容器启动失败"
    docker logs n8n-learning-website
    exit 1
fi

log_step "步骤 2/3: 测试应用..."

# 测试端口
if curl -f http://localhost:3001 > /dev/null 2>&1; then
    log_info "应用运行正常！"
else
    log_warn "应用可能未完全启动，请稍后再试"
fi

log_step "步骤 3/3: 配置防火墙（开放 3001 端口）..."

# 配置防火墙
if command -v ufw &> /dev/null; then
    ufw allow 3001/tcp 2>/dev/null || true
    log_info "UFW 防火墙已配置"
elif command -v firewall-cmd &> /dev/null; then
    firewall-cmd --permanent --add-port=3001/tcp 2>/dev/null || true
    firewall-cmd --reload 2>/dev/null || true
    log_info "Firewalld 防火墙已配置"
else
    log_warn "未检测到防火墙，如果无法访问请手动开放 3001 端口"
fi

# 完成
echo ""
echo "============================================"
echo "  🎉 HTTP 部署完成！"
echo "============================================"
echo ""
log_info "访问地址（任选一个）："
echo ""
echo "  1. 本地访问:"
echo "     http://localhost:3001"
echo ""
echo "  2. 服务器 IP 访问:"
echo "     http://$SERVER_IP:3001"
echo ""
if [ "$SERVER_IP" != "无法获取" ]; then
    echo "  3. 如果已配置域名（未配置 HTTPS）:"
    echo "     http://learning.own-jarvis.com:3001"
fi
echo ""
echo "常用命令："
echo "  查看日志: docker logs -f n8n-learning-website"
echo "  重启容器: docker restart n8n-learning-website"
echo "  停止容器: docker-compose down"
echo ""
log_warn "下一步：等域名准备好后，运行 upgrade-to-https.sh 添加 HTTPS"
echo "============================================"
