// 스크립트를 돌리지 않는 도구(검색, AI 요약)도 기록을 읽을 수 있게,
// 브라우저가 그린 기록·연표·지금 하는 일을 index.html 안에 미리 써 넣는다.
// data.js 를 고친 뒤 실행: node tools/prerender.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const file = path.join(root, 'index.html');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const port = 9361, sleep = ms => new Promise(r => setTimeout(r, ms));
// [이름, 시작 태그 안에서 찾을 글자]
const SLOTS = [['now', 'id="now"'], ['tl', 'id="tl"'], ['recent', 'id="recent"'], ['chips', 'id="chips"'], ['loglist', 'id="loglist"'], ['upd', 'id="upd"'],
  ...['reality', 'alpamayo', 'safety', 'control', 'drone'].map(k => ['rec-' + k, `data-rec="${k}"`])];

// 1. 처음 한 번은 빈 칸에 표시 주석을 넣는다
let src = fs.readFileSync(file, 'utf8');
for (const [name, attr] of SLOTS) {
  if (src.includes(`<!--pre:${name}-->`)) continue;
  const re = new RegExp(`(<(div|span)[^>]*${attr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^>]*>)(</\\2>)`);
  if (!re.test(src)) throw new Error('빈 칸을 못 찾음: ' + name);
  src = src.replace(re, `$1<!--pre:${name}--><!--/pre:${name}-->$3`);
}
fs.writeFileSync(file, src);

// 2. 브라우저로 열어 그려진 내용을 읽는다
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'prerender-'));
const edge = spawn(EDGE, ['--headless=new', '--no-first-run', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
let tab; for (let i = 0; i < 50 && !tab; i++) { await sleep(300); try { tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch {} }
const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const wait = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) { wait.get(m.id)(m); wait.delete(m.id); } };
const cmd = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await cmd('Page.enable');
await cmd('Page.navigate', { url: pathToFileURL(file).href + '#home' }); await sleep(2500);
const expr = `(()=>{const o={};${SLOTS.map(([n, a]) => `o[${JSON.stringify(n)}]=document.querySelector(${JSON.stringify('[' + a + ']')}).innerHTML;`).join('')}return o})()`;
const r = await cmd('Runtime.evaluate', { expression: expr, returnByValue: true });
ws.close(); edge.kill(); try { fs.rmSync(prof, { recursive: true, force: true }); } catch {}
const html = r.result?.result?.value; if (!html) throw new Error('읽기 실패: ' + JSON.stringify(r.result?.exceptionDetails ?? r));

// 3. 표시 주석 사이를 새 내용으로 바꾼다
src = fs.readFileSync(file, 'utf8');
for (const [name] of SLOTS) {
  const inner = html[name].replace(/<!--\/?pre:[\w-]+-->/g, '');
  const a = `<!--pre:${name}-->`, b = `<!--/pre:${name}-->`, i = src.indexOf(a), j = src.indexOf(b);
  src = src.slice(0, i + a.length) + inner + src.slice(j);
  console.log(name, inner.length);
}
fs.writeFileSync(file, src);
