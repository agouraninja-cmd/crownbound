// Crownbound's portable Windows launcher. Only the game in the browser updates.
// The launcher itself never runs downloaded scripts in Node.
import { createHash, randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';

export const site = 'https://agouraninja-cmd.github.io/crownbound/';
const address = '127.0.0.1:48260';
const cacheName = '.crownbound-updates';
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.woff2': 'font/woff2',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png',
  '.wasm': 'application/wasm', '.mp3': 'audio/mpeg', '.bin': 'application/octet-stream',
  '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8',
};
export const checksum = data => createHash('sha256').update(data).digest('hex');

function validate(manifest) {
  const files = manifest?.files;
  if (manifest?.format !== 1 || !files?.['index.html'] || !files['assets/start.js']) throw Error('Invalid release');
  for (const [name, hash] of Object.entries(files)) {
    if (!/^(?:[\w-]+\/)*[\w-][\w.-]*$/.test(name) || !Object.hasOwn(types, extname(name)) ||
        typeof hash !== 'string' || !/^[a-f0-9]{64}$/.test(hash)) throw Error('Invalid release file');
  }
  return files;
}

async function download(path, timeout) {
  const response = await fetch(site + path, { redirect: 'error', signal: AbortSignal.timeout(timeout) });
  if (!response.ok) throw Error('HTTP ' + response.status);
  return Buffer.from(await response.arrayBuffer());
}

async function store(path, bytes) {
  const tmp = path + '.' + randomUUID() + '.tmp';
  await writeFile(tmp, bytes, { flag: 'wx' });
  await rename(tmp, path);
}

// Changed assets live under their SHA-256. Switch the manifest only after all
// required files are present, so a partial update cannot break offline play.
export async function selectRelease(root, get = download, offline = false) {
  const bundled = validate(JSON.parse(await readFile(join(root, 'desktop-release.json'))));
  const cache = join(root, cacheName);
  const current = join(cache, 'current.json');
  // The ZIP's manifest describes the original download. A partial extraction
  // or a ZIP unpacked over an older version can leave different bytes on disk.
  async function prepare(files, fetchMissing, verifyGraphics = true) {
    const paths = new Map();
    const changes = [];
    for (const [name, hash] of Object.entries(files)) {
      const graphics = /^(bracken|highstrand|hero|folk)\//.test(name);
      if (bundled[name] === hash && !(verifyGraphics && graphics)) paths.set('/' + name, join(root, name));
      else {
        paths.set('/' + name, join(cache, hash));
        changes.push([name, hash]);
      }
    }
    const install = async () => {
      while (changes.length) {
        const [name, hash] = changes.pop();
        if (bundled[name] === hash) {
          const local = join(root, name);
          const bytes = await readFile(local).catch(() => null);
          if (bytes && checksum(bytes) === hash) {
            paths.set('/' + name, local);
            continue;
          }
        }
        const path = join(cache, hash);
        const copy = await readFile(path).catch(() => null);
        if (copy && checksum(copy) === hash) continue;
        if (!fetchMissing) throw Error('Incomplete cache');
        const data = await get(name + '?release=' + hash, 45000);
        if (checksum(data) !== hash) throw Error('Mismatched release file ' + name);
        await store(path, data);
      }
    };
    await Promise.all(Array.from({ length: Math.min(4, changes.length) }, install));
    return paths;
  }

  if (!offline) {
    try {
      const manifest = await get('desktop-release.json?check=' + Date.now(), 7000);
      const files = validate(JSON.parse(manifest));
      await mkdir(cache, { recursive: true });
      const paths = await prepare(files, true);
      await store(current, manifest);
      return paths;
    } catch (err) {
      console.warn('Update unavailable. Using your last complete release.', err.message);
    }
  }
  try { return await prepare(validate(JSON.parse(await readFile(current))), false); }
  catch { return prepare(bundled, false, false); }
}

export function gameServer(files) {
  return createServer(async (request, response) => {
    if (request.headers.host !== address || !['GET','HEAD'].includes(request.method)) {
      response.writeHead(403).end();
      return;
    }
    try {
      const path = new URL(request.url, 'http://' + address).pathname;
      const name = path === '/' ? '/index.html' : path;
      const file = files.get(name);
      if (!file) return response.writeHead(404).end();
      const data = await readFile(file);
      response.writeHead(200, {
        'Content-Type': types[extname(name)], 'Content-Length': data.length,
        'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff',
      });
      response.end(request.method === 'HEAD' ? undefined : data);
    } catch { response.writeHead(404).end(); }
  });
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const root = fileURLToPath(new URL('.', import.meta.url));
  console.log('Starting Crownbound…');
  const server = gameServer(await selectRelease(root, download, process.argv.includes('--offline')));
  server.on('error', err => {
    console.error(err.code === 'EADDRINUSE' ? 'Close the other Crownbound launcher first.' : err.message);
    process.exitCode = 1;
  });
  server.listen(48260, '127.0.0.1', () => {
    const url = 'http://' + address + '/';
    console.log('Crownbound  ' + url + '\nHighstrand  ' + url + '?test=campus\nKeep this window open while playing.');
    if (process.platform === 'win32' && process.argv.includes('--open')) {
      spawn('explorer.exe', [url + (process.argv.includes('--campus') ? '?test=campus' : '')], { windowsHide: true });
    }
  });
}
