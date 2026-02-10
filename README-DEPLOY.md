# 快速部署指南

## 📦 部署方式

### 方式 1️⃣：自动一键部署（推荐）

**适合：有服务器访问权限，想要最快速度部署**

```bash
# 1. 上传代码到服务器
# 在本地运行（Git Bash）：
cd scripts
chmod +x upload-to-server.sh
# 修改 upload-to-server.sh 中的服务器 IP
./upload-to-server.sh

# 2. SSH 登录服务器
ssh root@YOUR_SERVER_IP

# 3. 运行一键部署脚本
cd /root/n8n-learning-website
chmod +x scripts/quick-deploy.sh
# 修改 quick-deploy.sh 中的邮箱地址（用于 SSL 证书）
./scripts/quick-deploy.sh

# 完成！访问 https://learning.own-jarvis.com
```

**一键脚本会自动完成：**
- ✅ 安装 Docker、Docker Compose、Nginx
- ✅ 构建并启动容器
- ✅ 配置 Nginx 反向代理
- ✅ 申请 SSL 证书
- ✅ 配置防火墙
- ✅ 设置证书自动续期

---

### 方式 2️⃣：手动分步部署

**适合：需要自定义配置，或服务器已有部分环境**

#### 第 1 步：上传代码

```bash
# 本地打包
cd e:\n8n_project\n8n-ai-automation-bootcamp
tar -czf n8n-learning.tar.gz --exclude=node_modules --exclude=dist --exclude=.git .

# 上传到服务器
scp n8n-learning.tar.gz root@YOUR_SERVER_IP:/root/

# 在服务器上解压
ssh root@YOUR_SERVER_IP
mkdir -p /root/n8n-learning-website
tar -xzf n8n-learning.tar.gz -C /root/n8n-learning-website
cd /root/n8n-learning-website
```

#### 第 2 步：部署 Docker 容器

```bash
# 运行部署脚本
chmod +x deploy.sh
./deploy.sh

# 验证容器运行
docker ps | grep n8n-learning-website
curl http://localhost:3001
```

#### 第 3 步：配置 DNS

在域名管理面板添加 A 记录：
```
learning.own-jarvis.com → 您的服务器 IP
```

#### 第 4 步：配置 Nginx

```bash
# 复制 Nginx 配置
sudo cp nginx/learning.own-jarvis.com.conf /etc/nginx/sites-available/
sudo ln -s /etc/nginx/sites-available/learning.own-jarvis.com.conf /etc/nginx/sites-enabled/

# 测试并重启
sudo nginx -t
sudo systemctl restart nginx
```

#### 第 5 步：申请 SSL 证书

```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx -y

# 申请证书
sudo certbot --nginx -d learning.own-jarvis.com

# 设置自动续期
echo "0 0 * * * certbot renew --quiet" | sudo crontab -
```

---

## 📝 详细文档

完整部署文档请查看：[DEPLOYMENT.md](DEPLOYMENT.md)

## 🔍 常用命令

```bash
# 查看容器日志
docker logs -f n8n-learning-website

# 重启容器
docker restart n8n-learning-website

# 重启 Nginx
sudo systemctl restart nginx

# 查看 Nginx 日志
sudo tail -f /var/log/nginx/learning.own-jarvis.com.access.log

# 更新部署
cd /root/n8n-learning-website
./deploy.sh
```

## 🎯 部署架构

```
Internet (HTTPS)
    ↓
阿里云 ECS 服务器
    ↓
Nginx (80/443) ← SSL 证书
    ↓
反向代理到 localhost:3001
    ↓
Docker 容器 (n8n-learning-website)
    ↓
Node.js Express 服务器
    ↓
React 静态文件
```

## ✅ 检查清单

部署前确认：
- [ ] 服务器已安装 Docker
- [ ] 域名 DNS 已解析到服务器 IP
- [ ] 服务器防火墙已开放 80/443 端口
- [ ] 已准备 Let's Encrypt 用的邮箱地址

部署后验证：
- [ ] 容器正常运行：`docker ps | grep n8n-learning-website`
- [ ] 本地端口可访问：`curl http://localhost:3001`
- [ ] HTTP 可访问：`curl http://learning.own-jarvis.com`
- [ ] HTTPS 可访问：`curl https://learning.own-jarvis.com`
- [ ] 浏览器访问正常

## 🆘 遇到问题？

1. **容器无法启动**
   ```bash
   docker logs n8n-learning-website
   ```

2. **无法通过域名访问**
   ```bash
   # 检查 DNS
   nslookup learning.own-jarvis.com

   # 检查 Nginx
   sudo nginx -t
   sudo tail -f /var/log/nginx/error.log
   ```

3. **SSL 证书问题**
   ```bash
   sudo certbot certificates
   sudo certbot renew --dry-run
   ```

更多故障排查请参考：[DEPLOYMENT.md](DEPLOYMENT.md#🐛-故障排查)

## 📞 技术支持

- 详细文档：[DEPLOYMENT.md](DEPLOYMENT.md)
- Docker 日志：`docker logs n8n-learning-website`
- Nginx 日志：`/var/log/nginx/learning.own-jarvis.com.error.log`
