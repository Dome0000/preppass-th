import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const html = fs.readFileSync(path.resolve('dist/index.html'), 'utf8');
const matches = [...html.matchAll(/(?:src|href)="\.?\/?(?:preppass-th\/)?(assets\/[^"]+\.js)"/g)];
const uniqueFiles = [...new Set(matches.map((m) => m[1]))];

let totalBytes = 0;
for (const rel of uniqueFiles) {
  const full = path.resolve('dist', rel);
  const gz = zlib.gzipSync(fs.readFileSync(full)).length;
  totalBytes += gz;
  console.log(`${rel}: ${(gz / 1024).toFixed(2)} KB gz`);
}

const totalKb = totalBytes / 1024;
console.log(`Total initial JS: ${totalKb.toFixed(2)} KB gz (budget: 200.00 KB gz)`);
if (totalBytes > 200 * 1024) {
  console.error('Exceeded 200 KB gzip initial JS budget!');
  process.exit(1);
}
