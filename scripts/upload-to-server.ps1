# ============================================
# PowerShell 上传脚本（Windows 用户）
# 打包并上传代码到服务器
# ============================================

# 配置（请修改为您的服务器信息）
$SERVER_IP = "YOUR_SERVER_IP"
$SERVER_USER = "root"
$SERVER_PATH = "/root/n8n-learning-website"

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  打包并上传到服务器 (PowerShell)" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# 检查配置
if ($SERVER_IP -eq "YOUR_SERVER_IP") {
    Write-Host "[错误] 请先修改脚本中的 SERVER_IP 变量" -ForegroundColor Red
    exit 1
}

# 获取项目目录
$SCRIPT_DIR = Split-Path -Parent $MyInvocation.MyCommand.Path
$PROJECT_DIR = Split-Path -Parent $SCRIPT_DIR

Set-Location $PROJECT_DIR

Write-Host "[✓] 当前目录: $PROJECT_DIR" -ForegroundColor Green
Write-Host ""

# 检查是否安装 tar（Windows 10 1803+ 自带）
if (-not (Get-Command tar -ErrorAction SilentlyContinue)) {
    Write-Host "[错误] 未找到 tar 命令，请使用 Git Bash 或安装 tar" -ForegroundColor Red
    exit 1
}

# 生成文件名
$TIMESTAMP = Get-Date -Format "yyyyMMdd-HHmmss"
$ARCHIVE_NAME = "n8n-learning-$TIMESTAMP.tar.gz"

Write-Host "[→] 打包项目..." -ForegroundColor Yellow

# 打包（使用 tar 命令）
tar -czf $ARCHIVE_NAME `
    --exclude=node_modules `
    --exclude=dist `
    --exclude=.git `
    --exclude=.vscode `
    --exclude=.idea `
    --exclude=*.log `
    --exclude=.env `
    --exclude=.env.* `
    --exclude=.manus-logs `
    .

if ($LASTEXITCODE -eq 0) {
    Write-Host "[✓] 打包完成: $ARCHIVE_NAME" -ForegroundColor Green
} else {
    Write-Host "[错误] 打包失败" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "[→] 上传到服务器..." -ForegroundColor Yellow

# 上传到服务器（使用 scp）
scp $ARCHIVE_NAME "${SERVER_USER}@${SERVER_IP}:/tmp/"

if ($LASTEXITCODE -eq 0) {
    Write-Host "[✓] 上传成功" -ForegroundColor Green
} else {
    Write-Host "[错误] 上传失败" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "[→] 在服务器上解压..." -ForegroundColor Yellow

# 在服务器上执行命令
$SSH_COMMANDS = @"
set -e

# 创建目录
mkdir -p $SERVER_PATH

# 备份旧版本
if [ -d "$SERVER_PATH/client" ]; then
    echo "备份旧版本..."
    tar -czf $SERVER_PATH-backup-`$(date +%Y%m%d-%H%M%S).tar.gz -C $SERVER_PATH . 2>/dev/null || true
fi

# 解压新版本
echo "解压新版本..."
tar -xzf /tmp/$ARCHIVE_NAME -C $SERVER_PATH

# 清理临时文件
rm /tmp/$ARCHIVE_NAME

echo ""
echo "============================================"
echo "文件已上传到服务器: $SERVER_PATH"
echo "============================================"
echo ""
echo "接下来请运行："
echo "  cd $SERVER_PATH"
echo "  chmod +x deploy-http-only.sh"
echo "  ./deploy-http-only.sh"
echo ""
echo "或者使用快速部署："
echo "  cd $SERVER_PATH"
echo "  chmod +x scripts/quick-deploy.sh"
echo "  ./scripts/quick-deploy.sh"
echo "============================================"
"@

ssh "${SERVER_USER}@${SERVER_IP}" $SSH_COMMANDS

Write-Host ""
Write-Host "[→] 清理本地打包文件..." -ForegroundColor Yellow
Remove-Item $ARCHIVE_NAME

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "[✓] 上传完成！" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "SSH 登录命令:" -ForegroundColor Yellow
Write-Host "  ssh ${SERVER_USER}@${SERVER_IP}" -ForegroundColor White
Write-Host ""
