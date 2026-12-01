import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const distDir = resolve(process.cwd(), 'dist');
const distIndexFile = resolve(distDir, 'index.html');

if (!existsSync(distDir) || !existsSync(distIndexFile)) {
  console.error(
    '[deploy:guard] 找不到 /dist 或 dist/index.html，禁止部署。請先執行 npm run build。',
  );
  process.exit(1);
}

console.log('[deploy:guard] 已確認 /dist/index.html 存在，準備執行 gh-pages 部署。');
