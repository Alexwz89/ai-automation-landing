# 🚀 快速开始 - HTTP 先行部署

## 📌 部署策略

1. **现在**：部署 HTTP 版本，通过 IP:端口 访问
2. **稍后**：域名准备好后，升级到 HTTPS

---

## 第一阶段：HTTP 部署（现在就做）

### 步骤 1：打包并上传代码

**在本地 Windows 电脑上操作：**

```bash
# 打开 Git Bash 或 PowerShell
cd e:\n8n_project\n8n-ai-automation-bootcamp

# 打包代码（排除 node_modules 等）
tar -czf n8n-learning.tar.gz `
  --exclude=node_modules `
  --exclude=dist `
  --exclude=.git `
  --exclude=.vscode `
  --exclude=.idea `
  --exclude=*.log `
  .

# 上传到服务器（替换为您的服务器 IP）
scp n8n-learning.tar.gz root@YOUR_SERVER_IP:/root/

# 清理本地打包文件
rm n8n-learning.tar.gz
```

### 步骤 2：SSH 登录服务器

```bash
ssh root@YOUR_SERVER_IP
```

### 步骤 3：解压并部署

```bash
# 创建目录
mkdir -p /root/n8n-learning-website
cd /root/n8n-learning-website

# 解压代码
tar -xzf /root/n8n-learning.tar.gz

# 运行 HTTP 部署脚本
chmod +x deploy-http-only.sh
./deploy-http-only.sh
```

### 步骤 4：访问网站

部署完成后，通过以下方式访问：

```
方式 1: http://YOUR_SERVER_IP:3001
方式 2: http://localhost:3001 (在服务器上)
```

**示例：**
- 如果服务器 IP 是 `47.98.123.45`
- 访问：`http://47.98.123.45:3001`

---

## 第二阶段：升级到 HTTPS（域名准备好后）

### 前置条件

1. ✅ 域名已准备：`learning.own-jarvis.com`
2. ✅ DNS 已配置：A 记录指向服务器 IP
3. ✅ 准备一个邮箱地址（用于 Let's Encrypt）

### 升级步骤

```bash
# SSH 登录服务器
ssh root@YOUR_SERVER_IP

# 进入项目目录
cd /root/n8n-learning-website

# 修改邮箱地址
nano upgrade-to-https.sh
# 找到 EMAIL="your-email@example.com" 这行
# 修改为您的邮箱，例如：EMAIL="your@email.com"
# 保存：Ctrl+O，回车，退出：Ctrl+X

# 运行升级脚本
chmod +x upgrade-to-https.sh
./upgrade-to-https.sh
```

升级完成后访问：
- ✅ `https://learning.own-jarvis.com`
- ✅ `http://learning.own-jarvis.com` (自动跳转到 HTTPS)

---

## 📋 完整部署检查清单

### HTTP 阶段（现在）
- [ ] 代码已上传到服务器
- [ ] Docker 容器运行成功
- [ ] 通过 IP:3001 可以访问
- [ ] 防火墙已开放 3001 端口

### HTTPS 阶段（稍后）
- [ ] 域名已准备并生效
- [ ] DNS A 记录已配置
- [ ] Nginx 已安装
- [ ] SSL 证书申请成功
- [ ] 通过 HTTPS 域名可以访问
- [ ] HTTP 自动跳转到 HTTPS
- [ ] 证书自动续期已配置

---

## 🔧 常用命令

### Docker 容器管理
```bash
# 查看容器状态
docker ps | grep n8n-learning-website

# 查看日志（实时）
docker logs -f n8n-learning-website

# 重启容器
docker restart n8n-learning-website

# 停止容器
docker-compose down

# 启动容器
docker-compose up -d
```

### 升级到 HTTPS 后
```bash
# 查看 SSL 证书
certbot certificates

# 测试证书续期
certbot renew --dry-run

# 查看 Nginx 日志
tail -f /var/log/nginx/learning.own-jarvis.com.access.log

# 重启 Nginx
systemctl restart nginx
```

---

## 🐛 常见问题

### Q1: 无法通过 IP:3001 访问

**检查：**
```bash
# 1. 确认容器运行
docker ps | grep n8n-learning-website

# 2. 确认端口监听
netstat -tulpn | grep 3001

# 3. 检查防火墙
# Ubuntu/Debian
sudo ufw status
sudo ufw allow 3001/tcp

# CentOS
sudo firewall-cmd --list-ports
sudo firewall-cmd --permanent --add-port=3001/tcp
sudo firewall-cmd --reload

# 4. 检查阿里云安全组
# 登录阿里云控制台 → ECS → 安全组 → 添加入方向规则
# 端口：3001，授权对象：0.0.0.0/0
```

### Q2: 容器启动失败

```bash
# 查看详细日志
docker logs n8n-learning-website

# 检查镜像构建
docker images | grep n8n-learning-website

# 重新构建
docker-compose build --no-cache
docker-compose up -d
```

### Q3: 升级 HTTPS 时证书申请失败

**检查：**
1. 域名是否正确解析到服务器？
   ```bash
   nslookup learning.own-jarvis.com
   ```

2. 80 端口是否开放？
   ```bash
   curl http://learning.own-jarvis.com
   ```

3. 查看详细错误
   ```bash
   tail -f /var/log/letsencrypt/letsencrypt.log
   ```

---

## 📞 需要帮助？

- **查看完整文档**：[DEPLOYMENT.md](DEPLOYMENT.md)
- **容器日志**：`docker logs -f n8n-learning-website`
- **Nginx 日志**：`tail -f /var/log/nginx/error.log`

---

## 🎯 两阶段对比

| 阶段 | 访问方式 | 安全性 | 配置复杂度 |
|------|----------|--------|------------|
| **HTTP** (现在) | `http://IP:3001` | ⚠️ 无加密 | ✅ 简单 |
| **HTTPS** (稍后) | `https://域名` | ✅ 加密 | 🔧 中等 |

---

**开始部署吧！** 🚀

先完成 HTTP 部署，测试无误后，等域名准备好再升级到 HTTPS。
