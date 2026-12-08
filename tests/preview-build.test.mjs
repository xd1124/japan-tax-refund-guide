import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildPreview } from '../scripts/build-v8-preview.mjs';
import { boot, memoryStorage } from './helpers.mjs';

const root = path.resolve(import.meta.dirname, '..');

test('운영 앱에는 미리보기 표식·검색 제외·저장 접두사가 없고 기존 체크 상태를 복원', () => {
  const sourceFiles = directory => fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? sourceFiles(path.join(directory, entry.name)) : [path.join(directory, entry.name)]);
  for (const file of [path.join(root, 'index.html'), ...sourceFiles(path.join(root, 'assets')), ...sourceFiles(path.join(root, 'data'))].filter(file => /\.(html|js|css)$/.test(file))) {
    assert.doesNotMatch(fs.readFileSync(file, 'utf8'), /V8 Preview|noindex|v8-preview:/i, file);
  }
  const { document, storage } = boot({ storage: memoryStorage({ 'japan-refund-dashboard-checks-v2': JSON.stringify({ 0: true }) }) });
  assert.equal(document.querySelector('#checks input').checked, true);
  assert.equal(storage.getItem('japan-refund-dashboard-checks-v2'), '{"0":true}');
  const config = fs.readFileSync(path.join(root, '_config.yml'), 'utf8');
  for (const directory of ['docs', 'scripts', 'tests', 'node_modules', 'dist'])
    assert.match(config, new RegExp(`^  - ${directory}$`, 'm'));
  assert.equal(fs.existsSync(path.join(root, '.nojekyll')), false, '운영 Pages가 Jekyll exclude를 적용해야 함');
});

test('V8 정적 미리보기는 운영 소스·자료를 보존하고 실행 파일·폰트만 포함', t => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'v8-build-'));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const storage = fs.readFileSync(path.join(root, 'assets/js/storage.js'), 'utf8');
  const result = buildPreview({ output: path.join(temp, 'site'), revision: 'a'.repeat(40) });
  const published = fs.readFileSync(path.join(result.output, 'index.html'), 'utf8');
  assert(published.includes('V8 Preview'));
  assert(published.includes('noindex, nofollow'));
  assert(published.includes('https://xd1124.github.io/japan-tax-refund-guide/'));
  for (const unwanted of ['docs', 'tests', '.git', '.github', 'node_modules', 'scripts', 'AGENTS.md', '.env'])
    assert(!fs.existsSync(path.join(result.output, unwanted)), unwanted);
  for (const file of ['data/stores.js', 'data/providers.js', 'assets/images/airport-1.jpg',
    'assets/images/registration-email.png', 'assets/fonts/pretendard/LICENSE.txt',
    'assets/fonts/pretendard/Pretendard-Regular.subset.woff2',
    'assets/fonts/pretendard/Pretendard-SemiBold.subset.woff2',
    'assets/fonts/pretendard/Pretendard-Bold.subset.woff2']) {
    assert.deepEqual(fs.readFileSync(path.join(result.output, file)), fs.readFileSync(path.join(root, file)));
  }
  for (const match of published.matchAll(/(?:src|href)="(assets\/[^"?]+)(?:\?[^" ]+)?"/g))
    assert(fs.existsSync(path.join(result.output, match[1])), match[1]);
  assert.equal(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), html);
  assert.equal(fs.readFileSync(path.join(root, 'assets/js/storage.js'), 'utf8'), storage);
  assert.equal(JSON.parse(fs.readFileSync(path.join(result.output, 'preview-build.json'))).sourceCommit, 'a'.repeat(40));
  assert.throws(() => buildPreview({ output: root, revision: 'a'.repeat(40) }), /source directory/);
  const unrelated = path.join(temp, 'unrelated');fs.mkdirSync(unrelated);
  assert.throws(() => buildPreview({ output: unrelated, revision: 'a'.repeat(40) }), /not generated/);
});

test('미리보기 저장·초기화는 같은 도메인의 V7 저장 키를 읽거나 변경하지 않음', async t => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'v8-storage-'));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  const { output } = buildPreview({ output: path.join(temp, 'site'), revision: 'b'.repeat(40) });
  const { readSaved, writeSaved, removeSaved } = await import(pathToFileURL(path.join(output, 'assets/js/storage.js')));
  const saved = new Map([['checklist', '{"0":true}']]);
  const storage = {
    getItem: key => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value),
    removeItem: key => saved.delete(key),
  };
  assert.deepEqual(readSaved(storage, 'checklist', {}), {});
  writeSaved(storage, 'checklist', { 1: true });
  assert.equal(saved.get('checklist'), '{"0":true}');
  assert.deepEqual(readSaved(storage, 'checklist'), { 1: true });
  removeSaved(storage, 'checklist');
  assert.equal(saved.has('v8-preview:checklist'), false);
  assert.equal(saved.get('checklist'), '{"0":true}');
});
