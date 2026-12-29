const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const wordmark = `
  <a class="wordmark" href="/" aria-label="Fieldwork Supply Co. home">
    <span class="wordmark-name">Fieldwork</span>
    <span class="wordmark-subtitle">Supply Co.</span>
  </a>`;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

export function renderProduct(product, related, origin) {
  const formatPrice = amount => currency.format(amount);
  const dataLayerEntry = {
    event: 'view_item',
    ecommerce: {
      items: [{ item_id: product.id, item_name: product.name, price: product.price, quantity: 1 }]
    }
  };

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${product.name} | Fieldwork Supply Co.</title>
  <meta name="description" content="${escapeHtml(product.description)}">
  <meta property="og:image" content="${escapeHtml(origin + product.photos.main)}">
  <link rel="stylesheet" href="/store.css">
  <script>
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(${JSON.stringify(dataLayerEntry).replace(/</g, '\\u003c')});
  </script>
  <script defer src="/tag.js"></script>
  <script defer src="/store.js"></script>
</head>
<body class="product-page">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="announcement">Free shipping on orders over $100</div>
  <header class="site-header">
    <div class="header-inner">
      ${wordmark}
      <button class="bag-button" type="button" aria-haspopup="dialog">
        <span class="bag-icon" aria-hidden="true"></span> Bag <span class="bag-count">(0)</span>
      </button>
    </div>
  </header>
  <main class="container" id="main">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href="/">Home</a></li>
        <li><a href="#collection">Bags</a></li>
        <li aria-current="page">${product.name}</li>
      </ol>
    </nav>
    <article class="product">
      <section class="gallery" aria-label="Product photos" data-gallery-view="full">
        <div class="gallery-strip" role="group" aria-label="Photo view">
          <button type="button" class="thumbnail" data-view="full" aria-label="Full product view" aria-pressed="true">
            <img src="${product.photos.thumbnail}" alt="" width="81" height="62">
          </button>
          <button type="button" class="thumbnail" data-view="top" aria-label="Handle detail" aria-pressed="false">
            <img src="${product.photos.top}" alt="" width="81" height="62">
          </button>
          <button type="button" class="thumbnail" data-view="bottom" aria-label="Canvas and pocket detail" aria-pressed="false">
            <img src="${product.photos.bottom}" alt="" width="81" height="62">
          </button>
        </div>
        <img class="hero-photo" data-testid="pdp-main-image" src="${product.photos.main}" alt="${product.alt}" width="1440" height="1080" fetchpriority="high">
      </section>
      <section class="product-info" aria-labelledby="product-name">
        <p class="product-type">${escapeHtml(product.type)}</p>
        <h1 id="product-name">${product.name}</h1>
        <p class="price">
          <span class="sr-only">Sale price </span><span class="now">${formatPrice(product.price)}</span>
          <s><span class="sr-only">Original price </span>${formatPrice(product.originalPrice)}</s>
        </p>
        <p class="description">${escapeHtml(product.description)}</p>
        <div class="color">
          <span class="swatch" data-color="${product.color}" aria-hidden="true"></span>
          <span><strong>Color</strong> ${product.color}</span>
        </div>
        <form class="purchase">
          <div class="quantity">
            <button type="button" data-quantity="-1" aria-label="Decrease quantity">−</button>
            <input type="number" name="quantity" min="1" max="99" value="1" aria-label="Quantity" required>
            <button type="button" data-quantity="1" aria-label="Increase quantity">+</button>
          </div>
          <button class="primary-button" type="submit">Add to cart <span aria-hidden="true">↗</span></button>
        </form>
        <p class="stock"><span aria-hidden="true"></span> In stock and ready to ship</p>
        <div class="product-details">
          <section id="materials">
            <h2>Materials &amp; care</h2>
            <p>${escapeHtml(product.materials)}</p>
          </section>
          <section>
            <h2>Dimensions</h2>
            <p>${product.dimensions}</p>
          </section>
        </div>
      </section>
    </article>
    <section class="collection" id="collection" aria-labelledby="collection-title">
      <h2 id="collection-title">More from Fieldwork</h2>
      <a class="related-product" href="/products/${related.slug}">
        <img src="${related.photos.main}" alt="" width="120" height="90" loading="lazy">
        <span><strong>${related.name}</strong><span>${formatPrice(related.price)}</span></span>
        <span class="related-arrow" aria-hidden="true">↗</span>
      </a>
    </section>
  </main>
  <footer class="site-footer">
    <div class="container">
      ${wordmark}
    </div>
  </footer>
  <dialog class="bag-dialog" aria-labelledby="bag-title">
    <div class="bag-header">
      <h2 id="bag-title">Your bag</h2>
      <form method="dialog"><button class="close-button" aria-label="Close bag">×</button></form>
    </div>
    <p class="bag-empty">Your bag is empty.</p>
    <ul class="bag-items"></ul>
    <p class="bag-total" hidden></p>
    <form method="dialog"><button class="primary-button" type="submit">Continue shopping</button></form>
  </dialog>
</body>
</html>`;
}
