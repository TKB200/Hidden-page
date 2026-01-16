const products = [
  { id: 1, title: 'Glitter Crop Top', price: 19.99, cat: 'tops', img: 'https://via.placeholder.com/320x200/ffb6d5/000?text=Crop+Top' },
  { id: 2, title: 'Low-rise Jeans', price: 39.99, cat: 'bottoms', img: 'https://via.placeholder.com/320x200/ccf0ff/000?text=Jeans' },
  { id: 3, title: 'Platform Sneakers', price: 59.99, cat: 'accessories', img: 'https://via.placeholder.com/320x200/fff2cc/000?text=Sneakers' },
  { id: 4, title: 'Velvet Jacket', price: 79.99, cat: 'tops', img: 'https://via.placeholder.com/320x200/e6e6fa/000?text=Jacket' },
  { id: 5, title: 'Bling Belt', price: 14.99, cat: 'accessories', img: 'https://via.placeholder.com/320x200/ffe6f2/000?text=Belt' },
  { id: 6, title: 'Mini Skirt', price: 29.99, cat: 'bottoms', img: 'https://via.placeholder.com/320x200/e6ffe6/000?text=Skirt' },
  { id: 7, title: 'Nextpage', price: 1.00, cat: 'hidden', featured: true, img: 'https://via.placeholder.com/320x200/333/fff?text=Next+Page+>' }
];

let cart = [];

function $(s) { return document.querySelector(s) }

function renderProducts(list) {
  const root = $('#products');
  root.innerHTML = '';
  list.forEach(p => {
    const div = document.createElement('div');
    div.className = 'card';
    if (p.featured) div.classList.add('featured');
    if (p.cat === 'hidden') div.classList.add('hidden-item');
    div.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <h4>${p.title}</h4>
      <div class="price">$${p.price.toFixed(2)}</div>
      <button class="buy" data-id="${p.id}">Add to cart</button>
    `;
    root.appendChild(div);
  });
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  cart.push(p);
  updateCartCount();
}

function updateCartCount() {
  $('#cartCount').textContent = cart.length;
}

function showCart() {
  const m = $('#cartModal');
  const items = $('#cartItems');
  items.innerHTML = '';
  if (cart.length === 0) { items.textContent = 'Cart is empty.' }
  else {
    const ul = document.createElement('ul');
    cart.forEach((p, i) => { const li = document.createElement('li'); li.textContent = `${p.title} — $${p.price.toFixed(2)}`; ul.appendChild(li) });
    items.appendChild(ul);
  }
  m.style.display = 'flex';
}

function closeCart() { $('#cartModal').style.display = 'none'; }

document.addEventListener('click', e => {
  if (e.target.matches('.buy')) addToCart(Number(e.target.dataset.id));
});

document.addEventListener('DOMContentLoaded', () => {
  renderProducts(products.filter(p => p.cat !== 'hidden'));
  updateCartCount();

  $('#viewCart').addEventListener('click', showCart);
  $('#closeCart').addEventListener('click', closeCart);
  $('#checkout').addEventListener('click', () => {
    const hasNextPage = cart.some(item => item.title === 'Nextpage');
    if (hasNextPage) {
      alert('Secret item detected! Transferring to the Next Page...');
      window.location.href = 'nextpage.html';
    } else {
      alert('Checkout is retro — pretend purchase complete!');
      cart = [];
      updateCartCount();
      closeCart();
    }
  });

  $('#searchBtn').addEventListener('click', () => {
    const q = $('#q').value.toLowerCase().trim();
    const filtered = products.filter(p => p.title.toLowerCase().includes(q));
    renderProducts(filtered);
  });

  document.querySelectorAll('.sidebar a').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault(); const cat = a.dataset.cat;
      if (cat === 'all') renderProducts(products.filter(p => p.cat !== 'hidden')); else renderProducts(products.filter(p => p.cat === cat));
    });
  });
});
