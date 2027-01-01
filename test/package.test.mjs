import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('package.json', root), 'utf8'));
const patch = await readFile(new URL('cordis.patch.yml', root), 'utf8');
const client = (await readFile(new URL('client.js', root), 'utf8')).replace(/\r\n/g, '\n');

test('package has a unique public identity and a valid DSH bundle manifest', () => {
  assert.equal(manifest.name, 'dsh-reading-comfort');
  assert.equal(manifest.private, undefined);
  assert.equal(manifest.license, 'MIT');
  assert.equal(manifest.type, 'module');
  assert.equal(manifest.engines.dsh, '>=0.3.0-rc.5 <0.5.0-0');
  assert.equal(manifest.repository.url, 'git+https://github.com/codelearnerlu/dsh-reading-comfort.git');
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml');
  assert.equal(manifest.dsh.client.platform, 'web');
  assert.equal(manifest.dsh.client.immediately, true);
});

test('module loader id, source key, and bundle patch use the public package name', () => {
  assert.match(client, /^window\.__ModuleLoader__\.load\(\{\n  id: 'dsh-reading-comfort',/);
  assert.match(client, /const SOURCE = 'dsh-reading-comfort';/);
  assert.doesNotMatch(client, /@local\/eye-comfort/);
  assert.match(patch, /^- insert:/m);
  assert.match(patch, /id: eye-comfort/);
  assert.match(patch, /name: dsh-reading-comfort/);
});

test('runtime files, locales, and storefront artwork are present', async () => {
  assert.equal(manifest.exports['.'], './index.js');
  assert.equal(manifest.exports['./client'], './client.js');
  assert.equal(manifest.exports['./locale/*.json'], './locale/*.json');
  assert.equal(manifest.exports['./icon'], './icon.svg');
  for (const relative of ['index.js', 'client.js', 'icon.svg', 'assets/market-icon.png', 'README.md', 'CHANGELOG.md', 'LICENSE']) {
    assert.ok((await stat(new URL(relative, root))).size > 0, relative);
  }
  const png = await readFile(new URL('assets/market-icon.png', root));
  assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10], 'market icon is a PNG');
  assert.equal(png.readUInt32BE(16), 180, 'market icon width');
  assert.equal(png.readUInt32BE(20), 180, 'market icon height');
  for (const locale of ['en', 'zh']) {
    const value = JSON.parse(await readFile(new URL(`locale/${locale}.json`, root), 'utf8'));
    assert.equal(typeof value.meta.title, 'string');
    assert.ok(value.meta.title.length > 0);
    assert.ok(value.meta.description.length > 20);
  }
  const zh = JSON.parse(await readFile(new URL('locale/zh.json', root), 'utf8'));
  assert.equal(zh.meta.title, '护眼阅读');
});

test('README documents installation, local-only storage, and compatibility', async () => {
  const readme = await readFile(new URL('README.md', root), 'utf8');
  assert.match(readme, /dsh-reading-comfort\/main\/assets\/market-icon\.png/);
  assert.match(readme, /dsh plugin --profile desktop add github:codelearnerlu\/dsh-reading-comfort/);
  assert.match(readme, /`>=0\.3\.0-rc\.5 <0\.5\.0-0`/);
  assert.match(readme, /localStorage/);
  assert.match(readme, /dsh\.eye-comfort\.preset\.v1/);
});
