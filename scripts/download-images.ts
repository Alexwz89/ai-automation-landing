import * as fs from 'fs';
import * as path from 'path';
import * as https from 'https';
import * as http from 'http';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 所有需要下载的图片 URL 及其目标文件名
const imageMap: Record<string, string> = {
  // n8n logo
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/zGiaYQNoSuufrbeg.png': 'logo-n8n.png',

  // Docker logo
  'https://www.docker.com/wp-content/uploads/2022/03/Moby-logo.png': 'logo-docker.png',

  // OpenAI logo
  'https://cdn.oaistatic.com/_next/static/media/apple-touch-icon.59f2e898.png': 'logo-openai.png',

  // Claude logo
  'https://claude.ai/images/claude_app_icon.png': 'logo-claude.png',

  // 通义千问 logo
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/SzxQdTWmzVlpCkGE.jpg': 'logo-qwen.jpg',

  // DeepSeek logo
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/ECVGguryOtAXQQpv.jpg': 'logo-deepseek.jpg',

  // Gemini logo
  'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg': 'logo-gemini.svg',

  // 飞书 logo
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/nZEZXwwJZtCedWYl.png': 'logo-feishu.png',

  // Webhook icon
  'https://cdn-icons-png.flaticon.com/512/2165/2165004.png': 'icon-webhook.png',

  // Qdrant logo
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/sliENeIfaMiPUAXe.jpg': 'logo-qdrant.jpg',

  // Supabase logo
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/CeHLdUPNoEozTrzm.jpg': 'logo-supabase.jpg',

  // Alex 头像
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/VMXbYPzZmkVNUdAf.png': 'avatar-alex.png',

  // Jarvis 头像
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/HknKZtPXdompqjPa.png': 'avatar-jarvis.png',

  // Qdrant 小图标（如果与上面不同）
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/RyxVtoHVLEVzMoSI.png': 'icon-qdrant.png',

  // AI Agent 图标
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/xVXWQzsbjKWItUEd.png': 'icon-ai-agent.png',

  // Workflow 图标
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/HtdCyaWBzNBSbeJY.png': 'icon-workflow.png',
};

const outputDir = path.join(__dirname, '../client/public/image');

// 确保输出目录存在
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function downloadImage(url: string, filename: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const filepath = path.join(outputDir, filename);

    // 如果文件已存在，跳过下载
    if (fs.existsSync(filepath)) {
      console.log(`✓ 已存在: ${filename}`);
      resolve();
      return;
    }

    const protocol = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(filepath);

    console.log(`⬇ 下载中: ${filename}`);

    protocol.get(url, (response) => {
      // 处理重定向
      if (response.statusCode === 301 || response.statusCode === 302) {
        const redirectUrl = response.headers.location;
        if (redirectUrl) {
          file.close();
          fs.unlinkSync(filepath);
          downloadImage(redirectUrl, filename).then(resolve).catch(reject);
          return;
        }
      }

      if (response.statusCode !== 200) {
        file.close();
        fs.unlinkSync(filepath);
        reject(new Error(`下载失败: ${url} (状态码: ${response.statusCode})`));
        return;
      }

      response.pipe(file);

      file.on('finish', () => {
        file.close();
        console.log(`✓ 完成: ${filename}`);
        resolve();
      });
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
      }
      reject(err);
    });
  });
}

async function downloadAll() {
  console.log('开始下载图片...\n');

  const entries = Object.entries(imageMap);
  let succeeded = 0;
  let failed = 0;

  for (const [url, filename] of entries) {
    try {
      await downloadImage(url, filename);
      succeeded++;
    } catch (error) {
      console.error(`✗ 失败: ${filename}`);
      console.error(`  URL: ${url}`);
      console.error(`  错误: ${error instanceof Error ? error.message : String(error)}`);
      failed++;
    }
  }

  console.log(`\n下载完成!`);
  console.log(`成功: ${succeeded} 个`);
  console.log(`失败: ${failed} 个`);

  // 生成替换映射文件
  const mappingPath = path.join(__dirname, 'image-mapping.json');
  fs.writeFileSync(mappingPath, JSON.stringify(imageMap, null, 2));
  console.log(`\n映射文件已生成: ${mappingPath}`);
}

downloadAll().catch(console.error);
