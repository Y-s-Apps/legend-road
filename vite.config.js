import { defineConfig } from 'vite';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

// public/ のファイルを全部たどる（Service Worker に先読みさせるため）
function listPublic(dir, base = dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? listPublic(p, base) : [relative(base, p).split('\\').join('/')];
  });
}

// ビルドのたびに sw.js を作る。中身（ファイル名とその内容）が変わったときだけ版が上がる
function serviceWorker() {
  return {
    name: 'legend-road-sw',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const hash = createHash('sha256');
      const files = new Set(['./', './index.html']);
      for (const [name, item] of Object.entries(bundle)) {
        if (name.endsWith('.map')) continue;
        files.add('./' + name);
        hash.update(name);
        hash.update(item.type === 'chunk' ? item.code : String(item.source));
      }
      for (const f of listPublic('public')) {
        files.add('./' + f);
        hash.update(f);
        hash.update(readFileSync(join('public', f)));
      }
      const version = hash.digest('hex').slice(0, 10);
      const src = readFileSync('src/sw-template.js', 'utf8')
        .replace('__VERSION__', version)
        .replace('__FILES__', JSON.stringify([...files].sort(), null, 1));
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: src });
      this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version }) });
    },
  };
}

export default defineConfig({
  base: './', // GitHub Pages の /legend-road/ でもそのまま動くよう相対パスにする
  build: { outDir: 'docs', emptyOutDir: true, assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
  define: { __BUILD_DATE__: JSON.stringify(new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10)) },   // 日本の日付
  plugins: [serviceWorker()],
});
