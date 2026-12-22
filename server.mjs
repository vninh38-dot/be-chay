// Máy chủ nhỏ chạy trên chính máy này (webcam chỉ hoạt động khi mở qua địa chỉ localhost).
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { exec } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('.', import.meta.url));
const PORT = 8790, url = `http://localhost:${PORT}/`;
const files = { '/': ['index.html', 'text/html; charset=utf-8'], '/sw.js': ['sw.js', 'text/javascript; charset=utf-8'] };
const open = () => { if (!process.argv.includes('--no-open')) exec(`start "" "${url}"`); };
http.createServer(async (q, r) => {
  const f = files[q.url.split('?')[0]];
  if (!f) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': f[1], 'Cache-Control': 'no-cache' });
  r.end(await readFile(dir + f[0]));
}).on('error', e => {
  if (e.code === 'EADDRINUSE') { console.log('Game đang chạy sẵn, mở trình duyệt...'); open(); } else throw e;
}).listen(PORT, '127.0.0.1', () => { console.log('Game đang chạy tại ' + url + '\nĐóng cửa sổ này là tắt game.'); open(); });
