const form = document.querySelector('.selector-form');
const selector = document.querySelector('#selector');
const product = document.querySelector('#target');
const preview = document.querySelector('.product-preview');
const result = document.querySelector('.selector-result');
let loading = true;

function runSelector() {
  const source = preview.contentDocument;
  if (loading || !source) {
    result.textContent = 'Loading product page…';
    return;
  }

  const value = selector.value.trim();
  if (!value) {
    result.textContent = 'Enter a CSS selector.';
    return;
  }

  try {
    const count = source.querySelectorAll(value).length;
    const first = source.querySelector(value);
    const summary = count + (count === 1 ? ' match' : ' matches');
    if (!first) {
      result.textContent = summary;
      return;
    }

    const prefix = 'querySelector(…)';
    let readout;
    if (first.tagName === 'IMG') {
      readout = prefix + '.src → ' + JSON.stringify(first.src);
    } else if (first.tagName === 'META') {
      readout = prefix + '.getAttribute("content") → ' + JSON.stringify(first.getAttribute('content'));
    } else {
      const text = first.innerText?.trim().replace(/\s+/g, ' ') ?? '';
      readout = prefix + '.innerText → ' + JSON.stringify(text);
    }

    result.textContent = summary + '\n' + readout;
  } catch (error) {
    if (error.name !== 'SyntaxError') throw error;
    result.textContent = 'Invalid CSS selector. Check the syntax and try again.';
  }
}

function openProduct() {
  loading = true;
  result.textContent = 'Loading product page…';
  preview.src = product.value;
}

preview.addEventListener('load', () => {
  const pathname = new URL(preview.contentDocument.URL).pathname;
  const option = [...product.options].find(option => option.value === pathname);
  if (option) product.value = option.value;
  if (pathname === '/') product.selectedIndex = 0;
  loading = false;
  runSelector();
});
product.addEventListener('change', openProduct);
form.addEventListener('submit', event => {
  event.preventDefault();
  runSelector();
});

for (const button of document.querySelectorAll('[data-selector]')) {
  button.addEventListener('click', () => {
    selector.value = button.dataset.selector;
    runSelector();
  });
}

openProduct();
