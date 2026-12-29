(() => {
  const product = window.dataLayer.find(entry => entry.event === 'view_item').ecommerce.items[0];

  fetch('/collect', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      event: 'ProductView',
      product_id: product.item_id,
      name: product.item_name,
      price: null,
      image: null
    }),
    keepalive: true
  }).catch(() => {
    // A tracking failure should never break the storefront.
  });
})();
