import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { products } from './products.js';
import { renderProduct } from './storefront.js';

const output = new URL('./dist/netlify/', import.meta.url);
const publicDirectory = new URL('./public/', import.meta.url);
const origin = process.env.DEPLOY_PRIME_URL || process.env.URL || '';

await mkdir(new URL('img/', output), { recursive: true });

const assets = [
  'store.css',
  'store.js',
  'tag.js',
  ...products.flatMap(product => Object.values(product.photos).map(path => path.slice(1)))
];

await Promise.all(assets.map(asset =>
  copyFile(new URL(asset, publicDirectory), new URL(asset, output))
));

for (const [index, product] of products.entries()) {
  const related = products.find(item => item !== product);
  const page = renderProduct(product, related, origin);
  const directory = new URL('products/' + product.slug + '/', output);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), page);

  if (index === 0) {
    await writeFile(new URL('index.html', output), page);
  }
}
