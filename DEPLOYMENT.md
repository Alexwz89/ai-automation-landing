# n8n AI Bootcamp 网站部署指南

## 📋 部署架构

```
Internet
    ↓
宿主机 Nginx (80/443)
    ├─ workflow.own-jarvis.com → 现有项目
    └─ learning.own-jarvis.com → 新项目 (端口 3001)
           ↓
    Docker 容器 (n8n-learning-website)
```

## 🚀 快速部署（3 步完成）

### 步骤 1：上传代码到服务器

```bash
# 在本地打包代码
cd e:\n8n_project\n8n-ai-automation-bootcamp
tar -czf n8n-learning.tar.gz --exclude=node_modules --exclude=dist --exclude=.git .

# 上传到服务器（替换为您的服务器 IP）
scp n8n-learning.tar.gz root@YOUR_SERVER_IP:/root/

# SSH 登录服务器
ssh root@YOUR_SERVER_IP

# 解压代码
cd /root
mkdir -p n8n-learning-website
tar -xzf n8n-learning.tar.gz -C n8n-learning-website
cd n8n-learning-website
```

### 步骤 2：运行部署脚本

```bash
# 给脚本添加执行权限
chmod +x deploy.sh

# 运行部署脚本
./deploy.sh
```

部署脚本会自动：
- ✅ 检查 Docker 环境
- ✅ 构建镜像
- ✅ 启动容器（端口 3001）
- ✅ 验证运行状态

### 步骤 3：配置 Nginx 和 SSL

#### 3.1 安装 Nginx（如果未安装）

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nginx -y

# CentOS/RHEL
sudo yum install nginx -y

# 启动 Nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

#### 3.2 配置域名解析

在域名 DNS 管理面板添加 A 记录：
```
learning.own-jarvis.com → 您的服务器 IP
```

#### 3.3 部署 Nginx 配置

```bash
# 复制 Nginx 配置文件
sudo cp nginx/learning.own-jarvis.com.conf /etc/nginx/sites-available/

# 创建软链接（Debian/Ubuntu）
sudo ln -s /etc/nginx/sites-available/learning.own-jarvis.com.conf /etc/nginx/sites-enabled/

# 或者直接复制到 conf.d（CentOS）
# sudo cp nginx/learning.own-jarvis.com.conf /etc/nginx/conf.d/

# 测试配置
sudo nginx -t

# 重启 Nginx
sudo systemctl restart nginx
```

#### 3.4 申请 SSL 证书（Let's Encrypt）

```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx -y  # Ubuntu/Debian
# 或
sudo yum install certbot python3-certbot-nginx -y  # CentOS

# 申请证书（自动配置 Nginx）
sudo certbot --nginx -d learning.own-jarvis.com

# 或者手动申请
sudo certbot certonly --nginx -d learning.own-jarvis.com

# 设置自动续期
sudo certbot renew --dry-run

# 添加定时任务（每天检查）
echo "0 0 * * * certbot renew --quiet" | sudo crontab -
```

## ✅ 验证部署

### 1. 检查容器状态

```bash
# 查看运行中的容器
docker ps | grep n8n-learning-website

# 查看容器日志
docker logs -f n8n-learning-website

# 检查健康状态
docker inspect n8n-learning-website | grep Health -A 5
```

### 2. 测试本地访问

```bash
# 测试容器端口
curl http://localhost:3001

# 测试 Nginx 代理（HTTP）
curl http://learning.own-jarvis.com

# 测试 HTTPS
curl https://learning.own-jarvis.com
```

### 3. 浏览器访问

打开浏览器访问：
- **HTTP**: http://learning.own-jarvis.com
- **HTTPS**: https://learning.own-jarvis.com

## 🔧 常用管理命令

### Docker 容器管理

```bash
# 查看日志（实时）
docker logs -f n8n-learning-website

# 查看日志（最后 100 行）
docker logs --tail 100 n8n-learning-website

# 重启容器
docker restart n8n-learning-website

# 停止容器
docker stop n8n-learning-website

# 启动容器
docker start n8n-learning-website

# 进入容器
docker exec -it n8n-learning-website sh

# 查看容器资源占用
docker stats n8n-learning-website

# 删除容器
docker rm -f n8n-learning-website
```

### Docker Compose 管理

```bash
# 启动所有服务
docker-compose up -d

# 停止所有服务
docker-compose down

# 重启服务
docker-compose restart

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f

# 重新构建并启动
docker-compose up -d --build
```

### Nginx 管理

```bash
# 测试配置
sudo nginx -t

# 重启 Nginx
sudo systemctl restart nginx

# 查看 Nginx 状态
sudo systemctl status nginx

# 查看访问日志
sudo tail -f /var/log/nginx/learning.own-jarvis.com.access.log

# 查看错误日志
sudo tail -f /var/log/nginx/learning.own-jarvis.com.error.log
```

## 🔄 更新部署

```bash
# 1. 备份当前版本（可选）
docker tag n8n-learning-website:latest n8n-learning-website:backup-$(date +%Y%m%d)

# 2. 拉取最新代码
cd /root/n8n-learning-website
git pull  # 如果使用 Git
# 或者重新上传代码

# 3. 重新部署
./deploy.sh

# 4. 验证新版本
curl http://localhost:3001
```

## 🐛 故障排查

### 容器无法启动

```bash
# 查看详细日志
docker logs n8n-learning-website

# 检查端口占用
sudo netstat -tulpn | grep 3001

# 检查镜像是否构建成功
docker images | grep n8n-learning-website
```

### 无法通过域名访问

```bash
# 1. 检查 DNS 解析
nslookup learning.own-jarvis.com

# 2. 检查 Nginx 配置
sudo nginx -t

# 3. 检查 Nginx 日志
sudo tail -f /var/log/nginx/error.log

# 4. 检查防火墙
sudo ufw status  # Ubuntu
sudo firewall-cmd --list-all  # CentOS
```

### SSL 证书问题

```bash
# 检查证书状态
sudo certbot certificates

# 手动续期证书
sudo certbot renew

# 强制重新申请
sudo certbot delete --cert-name learning.own-jarvis.com
sudo certbot --nginx -d learning.own-jarvis.com
```

## 📊 监控和日志

### 设置日志轮转

创建 `/etc/logrotate.d/n8n-learning` 文件：

```bash
/var/log/nginx/learning.own-jarvis.com.*.log {
    daily
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 www-data adm
    sharedscripts
    postrotate
        [ -f /var/run/nginx.pid ] && kill -USR1 `cat /var/run/nginx.pid`
    endscript
}
```

### Docker 日志限制

已在 `docker-compose.yml` 中配置：
- 最大文件大小：10MB
- 保留文件数：3 个

## 🔒 安全建议

1. **定期更新系统**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

2. **配置防火墙**
   ```bash
   sudo ufw allow 80/tcp
   sudo ufw allow 443/tcp
   sudo ufw enable
   ```

3. **限制 SSH 访问**
   - 使用密钥登录
   - 禁用 root 密码登录
   - 修改默认 SSH 端口

4. **定期备份**
   ```bash
   # 备份脚本示例
   docker save n8n-learning-website:latest | gzip > backup-$(date +%Y%m%d).tar.gz
   ```

## 📞 支持

如遇到问题，请检查：
1. Docker 容器日志：`docker logs n8n-learning-website`
2. Nginx 错误日志：`/var/log/nginx/learning.own-jarvis.com.error.log`
3. 系统日志：`journalctl -xe`

## 🎉 部署完成检查清单

- [ ] 代码上传到服务器
- [ ] Docker 容器启动成功
- [ ] 本地端口 3001 可访问
- [ ] DNS 解析配置完成
- [ ] Nginx 配置部署完成
- [ ] SSL 证书申请成功
- [ ] HTTPS 访问正常
- [ ] 自动续期配置完成
- [ ] 防火墙规则配置完成
- [ ] 日志轮转配置完成

恭喜！您的网站已成功部署 🚀
