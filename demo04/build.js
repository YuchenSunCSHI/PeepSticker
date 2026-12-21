import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';

const { outputFiles } = await build({
  entryPoints: ['main.js'], bundle: true, minify: true, write: false, legalComments: 'inline'
});
const template = await readFile('index.html', 'utf8');
const script = outputFiles[0].text.replaceAll('</script', '<\\/script');
const standalone = template.replace(/<script type="importmap">[\s\S]*<\/script>/,
  () => `<script>${script}</script>`);
await writeFile('PeepSticker.html', standalone);
