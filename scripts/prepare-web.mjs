// 앱 빌드용으로 웹 파일(index.html, assets, lib)만 dist 폴더에 복사해요.
import { cpSync, rmSync, mkdirSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
for (const p of ['index.html', 'assets', 'lib']) {
  cpSync(p, `dist/${p}`, { recursive: true });
}
console.log('dist 준비 완료');
