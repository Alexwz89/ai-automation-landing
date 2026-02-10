#!/bin/bash

# ============================================
# n8n AI Bootcamp 网站部署脚本
# 适用于阿里云 ECS + Docker + Nginx
# ============================================

set -e  # 遇到错误立即退出

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 日志函数
log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 检查是否在服务器上运行
if [ ! -f "/etc/os-release" ]; then
    log_error "此脚本需要在 Linux 服务器上运行"
    exit 1
fi

log_info "开始部署 n8n AI Bootcamp 网站..."

# 1. 检查 Docker 是否安装
log_info "检查 Docker..."
if ! command -v docker &> /dev/null; then
    log_error "Docker 未安装，请先安装 Docker"
    exit 1
fi

if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    log_error "Docker Compose 未安装，请先安装 Docker Compose"
    exit 1
fi

# 2. 检查必要文件
if [ ! -f "pnpm-lock.yaml" ]; then
    log_error "pnpm-lock.yaml 文件不存在，请确保完整克隆了仓库"
    exit 1
fi

# 3. 停止并删除旧容器（如果存在）
log_info "停止旧容器..."
if docker compose version &> /dev/null; then
    docker compose down 2>/dev/null || true
else
    docker-compose down 2>/dev/null || true
fi

# 4. 构建新镜像
log_info "构建 Docker 镜像..."
if docker compose version &> /dev/null; then
    docker compose build
else
    docker-compose build
fi

# 5. 启动容器
log_info "启动容器..."
if docker compose version &> /dev/null; then
    docker compose up -d
else
    docker-compose up -d
fi

# 5. 等待容器启动
log_info "等待容器启动..."
sleep 5

# 6. 检查容器状态
log_info "检查容器状态..."
if docker ps | grep -q "n8n-learning-website"; then
    log_info "✓ 容器启动成功！"
else
    log_error "✗ 容器启动失败，请检查日志: docker logs n8n-learning-website"
    exit 1
fi

# 7. 检查健康状态
log_info "检查应用健康状态..."
sleep 3
if curl -f http://localhost:3001 > /dev/null 2>&1; then
    log_info "✓ 应用运行正常！"
else
    log_warn "应用可能未完全启动，请等待几秒后再检查"
fi

# 8. 显示容器日志（最后 20 行）
log_info "容器日志（最后 20 行）："
docker logs --tail 20 n8n-learning-website

# 9. 显示部署信息
echo ""
log_info "=========================================="
log_info "部署完成！"
log_info "=========================================="
log_info "容器名称: n8n-learning-website"
log_info "监听端口: 3001"
log_info "访问地址: http://localhost:3001"
log_info ""
log_info "查看日志: docker logs -f n8n-learning-website"
log_info "重启容器: docker restart n8n-learning-website"
log_info "停止容器: docker-compose down"
log_info "=========================================="
echo ""
log_warn "别忘了配置 Nginx 反向代理和 SSL 证书！"
log_warn "请参考 DEPLOYMENT.md 完成后续配置"
