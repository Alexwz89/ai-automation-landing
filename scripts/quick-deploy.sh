#!/bin/bash

# ============================================
# 一键部署脚本 - 在服务器上运行
# 自动完成 Docker + Nginx + SSL 配置
# ============================================

set -e

# 颜色
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# 配置变量
DOMAIN="learning.own-jarvis.com"
CONTAINER_PORT=3001
PROJECT_DIR="/root/n8n-learning-website"
EMAIL="your-email@example.com"  # 用于 Let's Encrypt

# 日志函数
log_info() { echo -e "${GREEN}[✓]${NC} $1"; }
log_warn() { echo -e "${YELLOW}[!]${NC} $1"; }
log_error() { echo -e "${RED}[✗]${NC} $1"; }
log_step() { echo -e "${BLUE}[→]${NC} $1"; }

# 检查是否为 root 用户
if [ "$EUID" -ne 0 ]; then
    log_error "请使用 root 用户运行此脚本"
    exit 1
fi

echo "============================================"
echo "  n8n AI Bootcamp 一键部署脚本"
echo "============================================"
echo ""

# 步骤 1: 检查系统环境
log_step "步骤 1/6: 检查系统环境..."

# 检测系统类型
if [ -f /etc/os-release ]; then
    . /etc/os-release
    OS=$ID
    log_info "检测到系统: $PRETTY_NAME"
else
    log_error "无法检测系统类型"
    exit 1
fi

# 步骤 2: 安装依赖
log_step "步骤 2/6: 检查并安装依赖..."

# 安装 Docker
if ! command -v docker &> /dev/null; then
    log_warn "Docker 未安装，正在安装..."
    curl -fsSL https://get.docker.com | sh
    systemctl start docker
    systemctl enable docker
    log_info "Docker 安装完成"
else
    log_info "Docker 已安装"
fi

# 安装 Docker Compose
if ! docker compose version &> /dev/null; then
    log_warn "Docker Compose 未安装，正在安装..."
    if [ "$OS" = "ubuntu" ] || [ "$OS" = "debian" ]; then
        apt-get update
        apt-get install -y docker-compose-plugin
    elif [ "$OS" = "centos" ] || [ "$OS" = "rhel" ]; then
        yum install -y docker-compose-plugin
    fi
    log_info "Docker Compose 安装完成"
else
    log_info "Docker Compose 已安装"
fi

# 安装 Nginx
if ! command -v nginx &> /dev/null; then
    log_warn "Nginx 未安装，正在安装..."
    if [ "$OS" = "ubuntu" ] || [ "$OS" = "debian" ]; then
        apt-get update
        apt-get install -y nginx
    elif [ "$OS" = "centos" ] || [ "$OS" = "rhel" ]; then
        yum install -y nginx
    fi
    systemctl start nginx
    systemctl enable nginx
    log_info "Nginx 安装完成"
else
    log_info "Nginx 已安装"
fi

# 步骤 3: 部署 Docker 容器
log_step "步骤 3/6: 部署 Docker 容器..."

cd "$PROJECT_DIR" || exit 1

# 停止旧容器
if docker ps -a | grep -q "n8n-learning-website"; then
    log_warn "停止旧容器..."
    docker compose down 2>/dev/null || true
fi

# 构建并启动
log_info "构建 Docker 镜像..."
docker compose build --no-cache

log_info "启动容器..."
docker compose up -d

# 等待启动
sleep 5

# 检查状态
if docker ps | grep -q "n8n-learning-website"; then
    log_info "容器启动成功"
else
    log_error "容器启动失败，查看日志: docker logs n8n-learning-website"
    exit 1
fi

# 步骤 4: 配置 Nginx
log_step "步骤 4/6: 配置 Nginx..."

# 创建临时配置（用于申请证书）
cat > /etc/nginx/sites-available/$DOMAIN.conf <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN;

    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    location / {
        proxy_pass http://127.0.0.1:$CONTAINER_PORT;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF

# 创建软链接
if [ -d "/etc/nginx/sites-enabled" ]; then
    ln -sf /etc/nginx/sites-available/$DOMAIN.conf /etc/nginx/sites-enabled/
else
    cp /etc/nginx/sites-available/$DOMAIN.conf /etc/nginx/conf.d/
fi

# 测试配置
nginx -t

# 重启 Nginx
systemctl restart nginx
log_info "Nginx 配置完成"

# 步骤 5: 申请 SSL 证书
log_step "步骤 5/6: 申请 SSL 证书..."

# 安装 Certbot
if ! command -v certbot &> /dev/null; then
    log_warn "Certbot 未安装，正在安装..."
    if [ "$OS" = "ubuntu" ] || [ "$OS" = "debian" ]; then
        apt-get update
        apt-get install -y certbot python3-certbot-nginx
    elif [ "$OS" = "centos" ] || [ "$OS" = "rhel" ]; then
        yum install -y certbot python3-certbot-nginx
    fi
fi

# 申请证书
log_info "申请 SSL 证书..."
certbot --nginx -d $DOMAIN --non-interactive --agree-tos -m $EMAIL --redirect

# 设置自动续期
(crontab -l 2>/dev/null; echo "0 0 * * * certbot renew --quiet") | crontab -

log_info "SSL 证书配置完成"

# 步骤 6: 配置防火墙
log_step "步骤 6/6: 配置防火墙..."

if command -v ufw &> /dev/null; then
    ufw allow 80/tcp
    ufw allow 443/tcp
    ufw --force enable
    log_info "UFW 防火墙配置完成"
elif command -v firewall-cmd &> /dev/null; then
    firewall-cmd --permanent --add-service=http
    firewall-cmd --permanent --add-service=https
    firewall-cmd --reload
    log_info "Firewalld 防火墙配置完成"
else
    log_warn "未检测到防火墙，请手动配置"
fi

# 完成
echo ""
echo "============================================"
echo "  🎉 部署完成！"
echo "============================================"
echo ""
log_info "域名: https://$DOMAIN"
log_info "容器: n8n-learning-website"
log_info "端口: $CONTAINER_PORT"
echo ""
echo "常用命令："
echo "  查看日志: docker logs -f n8n-learning-website"
echo "  重启容器: docker restart n8n-learning-website"
echo "  重启 Nginx: systemctl restart nginx"
echo ""
log_info "请在浏览器中访问: https://$DOMAIN"
echo "============================================"
