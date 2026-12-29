import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { products } from './products.js';
import { renderProduct } from './storefront.js';

const productRoutes = new Map(products.map(product => ['/products/' + product.slug, product]));
productRoutes.set('/', products[0]);

const publicFiles = new Map([
  ['/store.css', 'text/css; charset=utf-8'],
  ['/store.js', 'text/javascript; charset=utf-8'],
  ['/tag.js', 'text/javascript; charset=utf-8'],
  ['/facilitator.css', 'text/css; charset=utf-8'],
  ['/facilitator.js', 'text/javascript; charset=utf-8'],
  ...products.flatMap(product => Object.values(product.photos).map(path => [path, 'image/jpeg']))
]);

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '127.0.0.1';

async function handleRequest(request, response) {
  const base = new URL('http://' + (request.headers.host || 'localhost'));
  const pathname = new URL(request.url, base).pathname.replace(/\/$/, '') || '/';

  if (pathname === '/collect' && request.method === 'POST') {
    // The local collector acknowledges the event without forwarding or storing it.
    for await (const chunk of request) {
      // Drain the request body before acknowledging receipt.
    }
    response.writeHead(204, { 'Cache-Control': 'no-store' }).end();
    return;
  }

  if (request.method === 'GET' || request.method === 'HEAD') {
    const product = productRoutes.get(pathname);
    if (product) {
      const related = products.find(item => item !== product);
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(renderProduct(product, related, base.origin));
      return;
    }

    if (pathname === '/facilitator') {
      const page = await readFile(new URL('./public/facilitator.html', import.meta.url));
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(page);
      return;
    }

    if (publicFiles.has(pathname)) {
      const file = await readFile(new URL('./public' + pathname, import.meta.url));
      response.writeHead(200, { 'Content-Type': publicFiles.get(pathname) }).end(file);
      return;
    }
  }

  if (pathname === '/collect') {
    response.writeHead(405, { Allow: 'POST' }).end();
    return;
  }

  response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Page not found.');
}

createServer((request, response) => {
  handleRequest(request, response).catch(error => {
    console.error(error);
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Unable to load this page.');
  });
}).listen(port, host, function () {
  console.log('Storefront running at http://' + host + ':' + this.address().port);
});
