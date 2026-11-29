import { cp, mkdir } from 'node:fs/promises';

const output = new URL('./dist/', import.meta.url);
await mkdir(output, { recursive: true });
for (const file of ['index.html', 'mangas.html', 'manhuas.html', 'manhwas.html', 'styles.css', 'app.js', 'favicon.svg', 'covers']) {
  await cp(new URL(`./${file}`, import.meta.url), new URL(`./${file}`, output), { recursive: true, force: true });
}
