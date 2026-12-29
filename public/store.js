// A server started before the template update can still serve the old markup.
document.querySelector('.site-header nav[aria-label="Store navigation"]')?.remove();
document.querySelector('.site-footer a[href="#collection"]')?.remove();

for (const details of document.querySelectorAll('.product-details > details')) {
  const section = document.createElement('section');
  if (details.id) section.id = details.id;

  const summary = details.querySelector('summary');
  const heading = document.createElement('h2');
  heading.textContent = summary.textContent;
  summary.replaceWith(heading);

  section.append(...details.childNodes);
  details.replaceWith(section);
}

const photo = document.querySelector('.hero-photo');
const gallery = photo.closest('.gallery');
const thumbnails = gallery.querySelectorAll('.thumbnail');
const mainImage = gallery.querySelector('[data-testid="pdp-main-image"]');
const galleryView = gallery.hasAttribute('data-gallery-view') ? gallery : photo;
gallery.style.setProperty('--main-photo', 'url(' + JSON.stringify(mainImage.src) + ')');

for (const thumbnail of thumbnails) {
  thumbnail.addEventListener('click', () => {
    galleryView.dataset.galleryView = thumbnail.dataset.view;
    for (const button of thumbnails) {
      button.setAttribute('aria-pressed', String(button === thumbnail));
    }
  });
}

const purchase = document.querySelector('.purchase');
const quantity = purchase.elements.quantity;

for (const button of purchase.querySelectorAll('[data-quantity]')) {
  button.addEventListener('click', () => {
    const next = (quantity.valueAsNumber || 1) + Number(button.dataset.quantity);
    quantity.value = Math.max(Number(quantity.min), Math.min(Number(quantity.max), next));
  });
}

const dialog = document.querySelector('.bag-dialog');
const bagButton = document.querySelector('.bag-button');
const bagCount = document.querySelector('.bag-count');
const bagItems = document.querySelector('.bag-items');
const bagEmpty = document.querySelector('.bag-empty');
const bagTotal = document.querySelector('.bag-total');
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const storageKey = 'fieldwork-bag';
const bag = new Map(JSON.parse(sessionStorage.getItem(storageKey) || '[]'));

function renderBag() {
  let count = 0;
  let total = 0;
  bagItems.replaceChildren();

  for (const { name, price, quantity } of bag.values()) {
    count += quantity;
    const subtotal = price * quantity;
    total += subtotal;

    const item = document.createElement('li');
    const label = document.createElement('span');
    const amount = document.createElement('strong');
    label.textContent = name + ' × ' + quantity;
    amount.textContent = money.format(subtotal);
    item.append(label, amount);
    bagItems.append(item);
  }

  bagCount.textContent = '(' + count + ')';
  bagEmpty.hidden = count > 0;
  bagTotal.hidden = count === 0;
  bagTotal.textContent = 'Subtotal ' + money.format(total);
}

bagButton.addEventListener('click', () => dialog.showModal());
purchase.addEventListener('submit', event => {
  event.preventDefault();
  const product = window.dataLayer.find(entry => entry.event === 'view_item').ecommerce.items[0];
  const previousQuantity = bag.get(product.item_id)?.quantity ?? 0;
  bag.set(product.item_id, {
    name: product.item_name,
    price: product.price,
    quantity: previousQuantity + quantity.valueAsNumber
  });
  sessionStorage.setItem(storageKey, JSON.stringify([...bag]));
  renderBag();
  dialog.showModal();
});

renderBag();
