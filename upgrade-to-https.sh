#!/bin/bash

# ============================================
# 升级到 HTTPS 脚本
# 在已部署 HTTP 版本后运行
# ============================================

set -e

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

log_info() { echo -e "${GREEN}[✓]${NC} $1"; }
log_warn() { echo -e "${YELLOW}[!]${NC} $1"; }
log_error() { echo -e "${RED}[✗]${NC} $1"; }
log_step() { echo -e "${BLUE}[→]${NC} $1"; }

# 配置
DOMAIN="learning.own-jarvis.com"
EMAIL="your-email@example.com"  # 修改为您的邮箱
CONTAINER_PORT=3001

echo "============================================"
echo "  升级到 HTTPS"
echo "============================================"
echo ""

# 检查是否为 root
if [ "$EUID" -ne 0 ]; then
    log_error "请使用 root 用户运行此脚本"
    exit 1
fi

# 检查邮箱是否已修改
if [ "$EMAIL" = "your-email@example.com" ]; then
    log_error "请先修改脚本中的 EMAIL 变量为您的邮箱地址"
    exit 1
fi

# 检查容器是否运行
if ! docker ps | grep -q "n8n-learning-website"; then
    log_error "容器未运行，请先运行 deploy-http-only.sh"
    exit 1
fi

log_step "步骤 1/4: 检查 DNS 解析..."

# 检查 DNS
if nslookup $DOMAIN 2>/dev/null | grep -q "Address"; then
    log_info "DNS 解析正常"
else
    log_warn "DNS 可能未生效，请确认域名已解析到服务器 IP"
    read -p "是否继续？(y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

log_step "步骤 2/4: 安装 Nginx（如果未安装）..."

if ! command -v nginx &> /dev/null; then
    log_warn "Nginx 未安装，正在安装..."
    if [ -f /etc/os-release ]; then
        . /etc/os-release
        if [ "$ID" = "ubuntu" ] || [ "$ID" = "debian" ]; then
            apt-get update
            apt-get install -y nginx
        elif [ "$ID" = "centos" ] || [ "$ID" = "rhel" ]; then
            yum install -y nginx
        fi
    fi
    systemctl start nginx
    systemctl enable nginx
    log_info "Nginx 安装完成"
else
    log_info "Nginx 已安装"
fi

log_step "步骤 3/4: 配置 Nginx（HTTP）..."

# 创建 Nginx 配置（先配置 HTTP，用于申请证书）
cat > /etc/nginx/sites-available/$DOMAIN.conf <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN;

    # Let's Encrypt ACME challenge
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

# 创建 certbot 目录
mkdir -p /var/www/certbot

# 测试配置
nginx -t

# 重启 Nginx
systemctl restart nginx
log_info "Nginx 配置完成"

log_step "步骤 4/4: 申请 SSL 证书..."

# 安装 Certbot
if ! command -v certbot &> /dev/null; then
    log_warn "Certbot 未安装，正在安装..."
    if [ -f /etc/os-release ]; then
        . /etc/os-release
        if [ "$ID" = "ubuntu" ] || [ "$ID" = "debian" ]; then
            apt-get update
            apt-get install -y certbot python3-certbot-nginx
        elif [ "$ID" = "centos" ] || [ "$ID" = "rhel" ]; then
            yum install -y certbot python3-certbot-nginx
        fi
    fi
fi

# 申请证书
log_info "申请 SSL 证书..."
certbot --nginx -d $DOMAIN --non-interactive --agree-tos -m $EMAIL --redirect

if [ $? -eq 0 ]; then
    log_info "SSL 证书申请成功"
else
    log_error "SSL 证书申请失败，请检查："
    echo "  1. 域名是否正确解析到服务器"
    echo "  2. 80 端口是否可访问"
    echo "  3. 防火墙是否开放 80/443 端口"
    exit 1
fi

# 设置自动续期
(crontab -l 2>/dev/null; echo "0 0 * * * certbot renew --quiet") | crontab -
log_info "已配置证书自动续期"

# 配置防火墙
log_info "配置防火墙..."
if command -v ufw &> /dev/null; then
    ufw allow 80/tcp 2>/dev/null || true
    ufw allow 443/tcp 2>/dev/null || true
    log_info "UFW 防火墙已配置"
elif command -v firewall-cmd &> /dev/null; then
    firewall-cmd --permanent --add-service=http 2>/dev/null || true
    firewall-cmd --permanent --add-service=https 2>/dev/null || true
    firewall-cmd --reload 2>/dev/null || true
    log_info "Firewalld 防火墙已配置"
fi

# 完成
echo ""
echo "============================================"
echo "  🎉 HTTPS 升级完成！"
echo "============================================"
echo ""
log_info "访问地址："
echo ""
echo "  HTTPS (推荐): https://$DOMAIN"
echo "  HTTP (自动跳转): http://$DOMAIN"
echo ""
echo "SSL 证书信息："
certbot certificates 2>/dev/null | grep -A 5 $DOMAIN || echo "  使用 'certbot certificates' 查看"
echo ""
echo "常用命令："
echo "  查看证书: certbot certificates"
echo "  手动续期: certbot renew"
echo "  Nginx 日志: tail -f /var/log/nginx/$DOMAIN.access.log"
echo "============================================"
