import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// URL 到本地路径的映射
const urlReplacements: Record<string, string> = {
  // n8n logo
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/zGiaYQNoSuufrbeg.png': '/image/logo-n8n.png',

  // Docker logo (使用 SVG)
  'https://www.docker.com/wp-content/uploads/2022/03/Moby-logo.png': '/image/logo-docker.svg',

  // OpenAI logo
  'https://cdn.oaistatic.com/_next/static/media/apple-touch-icon.59f2e898.png': '/image/logo-openai.png',

  // Claude logo
  'https://claude.ai/images/claude_app_icon.png': '/image/logo-claude.png',

  // 通义千问 logo
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/SzxQdTWmzVlpCkGE.jpg': '/image/logo-qwen.jpg',

  // DeepSeek logo
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/ECVGguryOtAXQQpv.jpg': '/image/logo-deepseek.jpg',

  // Gemini logo
  'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg': '/image/logo-gemini.svg',

  // 飞书 logo
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/nZEZXwwJZtCedWYl.png': '/image/logo-feishu.png',

  // Webhook icon
  'https://cdn-icons-png.flaticon.com/512/2165/2165004.png': '/image/icon-webhook.png',

  // Qdrant logo
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/sliENeIfaMiPUAXe.jpg': '/image/logo-qdrant.jpg',

  // Supabase logo
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/CeHLdUPNoEozTrzm.jpg': '/image/logo-supabase.jpg',

  // Alex 头像
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/VMXbYPzZmkVNUdAf.png': '/image/avatar-alex.png',

  // Jarvis 头像
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/HknKZtPXdompqjPa.png': '/image/avatar-jarvis.png',

  // 其他图标
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/RyxVtoHVLEVzMoSI.png': '/image/icon-qdrant.png',
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/xVXWQzsbjKWItUEd.png': '/image/icon-ai-agent.png',
  'https://files.manuscdn.com/user_upload_by_module/session_file/310419663032685687/HtdCyaWBzNBSbeJY.png': '/image/icon-workflow.png',
};

// 需要处理的文件
const filesToProcess = [
  'client/src/pages/Home.tsx',
  'client/src/pages/CoachingPage.tsx',
  'client/src/pages/BootcampPage.tsx',
  'client/src/pages/Xingqiu.tsx',
  'client/src/components/Navbar.tsx',
];

function replaceInFile(filePath: string): { replaced: number; file: string } {
  const fullPath = path.join(__dirname, '..', filePath);

  if (!fs.existsSync(fullPath)) {
    console.log(`⚠ 文件不存在: ${filePath}`);
    return { replaced: 0, file: filePath };
  }

  let content = fs.readFileSync(fullPath, 'utf-8');
  let replacedCount = 0;

  // 替换所有匹配的 URL
  for (const [oldUrl, newPath] of Object.entries(urlReplacements)) {
    const regex = new RegExp(oldUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    const matches = content.match(regex);
    if (matches) {
      content = content.replace(regex, newPath);
      replacedCount += matches.length;
    }
  }

  if (replacedCount > 0) {
    fs.writeFileSync(fullPath, content, 'utf-8');
    console.log(`✓ ${filePath}: 替换了 ${replacedCount} 处`);
  } else {
    console.log(`- ${filePath}: 无需替换`);
  }

  return { replaced: replacedCount, file: filePath };
}

function main() {
  console.log('开始替换图片 URL...\n');

  let totalReplaced = 0;
  const results: Array<{ replaced: number; file: string }> = [];

  for (const file of filesToProcess) {
    const result = replaceInFile(file);
    results.push(result);
    totalReplaced += result.replaced;
  }

  console.log(`\n替换完成！`);
  console.log(`总共替换: ${totalReplaced} 处`);
  console.log(`处理文件: ${filesToProcess.length} 个`);

  // 显示详细统计
  console.log('\n详细统计:');
  results
    .filter((r) => r.replaced > 0)
    .forEach((r) => {
      console.log(`  ${r.file}: ${r.replaced} 处`);
    });
}

main();
