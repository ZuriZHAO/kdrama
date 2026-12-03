const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createHash } = require('node:crypto');

const root = path.resolve(__dirname, '..');
const dist = path.resolve(root, 'dist');
if (!dist.startsWith(root + path.sep)) throw new Error('构建目录超出项目范围');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
const catalogScript = fs.readFileSync(path.join(root, 'data/catalog.js'), 'utf8');
const catalogVersion = createHash('sha256').update(catalogScript).digest('hex').slice(0, 16);
for (const name of ['index.html', 'submit.html', 'review.html', 'manage.html', 'compare.html']) {
  const html = fs.readFileSync(path.join(root, name === 'index.html' ? name : 'pages/' + name), 'utf8');
  fs.writeFileSync(path.join(dist, name), html.replace(/(src="(?:\.\/)?data\/catalog\.js)(?:\?[^"]*)?"/g, `$1?v=${catalogVersion}"`));
}
for (const folder of ['js', 'css']) fs.cpSync(path.join(root, folder), path.join(dist, folder), { recursive: true });
fs.mkdirSync(path.join(dist, 'data'));
for (const name of ['catalog.js', 'korea-map.js']) fs.copyFileSync(path.join(root, 'data', name), path.join(dist, 'data', name));
// This manifest is deployed with the site, so it proves visibility rather than just a successful import.
const context = { window: {} };
vm.runInNewContext(catalogScript, context);
fs.writeFileSync(path.join(dist, 'data/catalog.json'), JSON.stringify(require('./catalog-format.cjs').pack(context.window.KDRAMA_CATALOG)));
require('./catalog-split.cjs').write(path.join(dist,'data','catalog-parts'),context.window.KDRAMA_CATALOG);
const updates = (context.window.KDRAMA_CATALOG.updates || []).map(({ issueNumber, workId, landmarkId, reviewedAt, bodyHash }) => ({ issueNumber, workId, landmarkId, reviewedAt, ...(bodyHash ? { bodyHash } : {}) }));
fs.writeFileSync(path.join(dist, 'data/publication-status.json'), JSON.stringify({ updates }));
fs.cpSync(path.join(root, 'vendor'), path.join(dist, 'vendor'), { recursive: true });
if (fs.existsSync(path.join(root, 'assets'))) fs.cpSync(path.join(root, 'assets'), path.join(dist, 'assets'), { recursive: true });
fs.writeFileSync(path.join(dist, '.nojekyll'), '');
console.log(`已生成 GitHub Pages 静态站点：${dist}`);
