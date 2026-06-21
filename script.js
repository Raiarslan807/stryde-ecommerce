/* ═══════════════════════════════════
   NOVASTRIDE — E-Commerce Landing
   script.js
═══════════════════════════════════ */

// ── PRODUCT DATA (PKR pricing) ──
const PRODUCTS = [
  { id: 1, name: "Pulse Runner",     cat: "running", price: 6999,  shoe: "runner",  palette: ["#ff5c1a","#ffb199"], badge: "New" },
  { id: 2, name: "Street Glide",     cat: "casual",  price: 4999,  shoe: "slipon",  palette: ["#1f2937","#9ca3af"], badge: null },
  { id: 3, name: "Apex Trainer",     cat: "sport",   price: 7999,  shoe: "trainer", palette: ["#0ea5e9","#bae6fd"], badge: "Hot" },
  { id: 4, name: "Cloudwalk Low",    cat: "casual",  price: 5999,  shoe: "lowtop",  palette: ["#f8fafc","#cbd5e1"], badge: null },
  { id: 5, name: "Velocity X",       cat: "running", price: 8999,  shoe: "runner",  palette: ["#7c3aed","#c4b5fd"], badge: "Best Seller" },
  { id: 6, name: "Court Classic",    cat: "sport",   price: 6499,  shoe: "trainer", palette: ["#dc2626","#fca5a5"], badge: null },
  { id: 7, name: "Urban Slip-On",    cat: "casual",  price: 4499,  shoe: "slipon",  palette: ["#16a34a","#86efac"], badge: null },
  { id: 8, name: "Marathon Pro",     cat: "running", price: 9999,  shoe: "runner",  palette: ["#0f172a","#64748b"], badge: "New" },
];

// ── SVG SNEAKER ILLUSTRATIONS (original, code-drawn, copyright-free) ──
// Each style is a distinct silhouette; colors are injected per-product via `palette`.
function shoeSVG(style, [base, sole]) {
  const shapes = {
    runner: `
      <path d="M14 70 Q10 60 20 54 L42 40 Q58 30 78 32 L132 38 Q150 40 158 52 L162 64 Q164 72 156 76 L40 80 Q18 80 14 70 Z" fill="${base}"/>
      <path d="M42 40 Q58 30 78 32 L120 36 L96 56 L42 50 Z" fill="${sole}" opacity="0.55"/>
      <path d="M14 70 Q10 78 22 82 L150 82 Q166 80 162 70 L156 76 Q150 80 132 80 L30 80 Q18 80 14 70 Z" fill="${sole}"/>
      <circle cx="70" cy="46" r="2.4" fill="white" opacity=".8"/>
      <circle cx="82" cy="44" r="2.4" fill="white" opacity=".8"/>
      <circle cx="94" cy="43" r="2.4" fill="white" opacity=".8"/>
    `,
    slipon: `
      <path d="M18 68 Q14 56 28 50 L60 40 Q80 34 110 38 L150 46 Q162 50 160 62 L158 70 Q156 78 144 78 L30 78 Q18 76 18 68 Z" fill="${base}"/>
      <path d="M28 50 Q44 44 62 46 L58 64 L26 62 Q22 56 28 50 Z" fill="${sole}" opacity=".5"/>
      <path d="M18 68 Q16 76 28 80 L146 80 Q160 78 158 70 L150 76 Q140 78 120 78 L34 78 Q20 76 18 68 Z" fill="${sole}"/>
    `,
    trainer: `
      <path d="M16 66 Q12 54 26 48 L50 38 Q70 30 96 32 L140 38 Q156 42 160 56 L162 66 Q164 76 152 78 L34 80 Q16 78 16 66 Z" fill="${base}"/>
      <path d="M50 38 Q70 30 96 32 L130 36 L110 54 L50 48 Z" fill="${sole}" opacity=".55"/>
      <path d="M16 66 Q14 76 28 80 L154 80 Q166 78 162 66 L152 78 Q144 80 124 80 L32 80 Q18 78 16 66 Z" fill="${sole}"/>
      <rect x="64" y="42" width="3" height="10" rx="1.5" fill="white" opacity=".7"/>
      <rect x="74" y="40" width="3" height="10" rx="1.5" fill="white" opacity=".7"/>
      <rect x="84" y="39" width="3" height="10" rx="1.5" fill="white" opacity=".7"/>
    `,
    lowtop: `
      <path d="M20 64 Q18 52 32 47 L58 39 Q76 33 102 35 L138 40 Q154 44 156 58 L158 66 Q160 76 148 78 L36 80 Q20 76 20 64 Z" fill="${base}"/>
      <path d="M58 39 Q76 33 102 35 L128 38 L106 54 L58 48 Z" fill="${sole}" opacity=".45"/>
      <path d="M20 64 Q18 74 32 80 L150 80 Q162 78 158 66 L148 78 Q138 80 118 80 L34 80 Q22 76 20 64 Z" fill="${sole}"/>
    `,
  };
  return `
    <svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg" class="shoe-svg" role="img" aria-label="Sneaker illustration">
      ${shapes[style] || shapes.runner}
    </svg>
  `;
}

// Format number as PKR currency, e.g. 6999 -> "Rs. 6,999"
function formatPKR(amount) {
  return 'Rs. ' + amount.toLocaleString('en-PK');
}

let cart = [];
let activeFilter = 'all';

// ── RENDER PRODUCTS ──
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const filtered = activeFilter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeFilter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-thumb" style="--shoe-bg1:${p.palette[1]}22; --shoe-bg2:${p.palette[0]}11;">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        ${shoeSVG(p.shoe, p.palette)}
      </div>
      <div class="product-body">
        <p class="product-cat">${p.cat}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-row">
          <span class="product-price">${formatPKR(p.price)}</span>
          <button class="add-btn" data-id="${p.id}" aria-label="Add to cart">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  // Bind add-to-cart buttons
  grid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => addToCart(parseInt(btn.dataset.id)));
  });
}

// ── FILTERS ──
document.getElementById('filterRow').addEventListener('click', e => {
  const chip = e.target.closest('.filter-chip');
  if (!chip) return;
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  activeFilter = chip.dataset.filter;
  renderProducts();
});

// ── CART LOGIC ──
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  showToast(`${product.name} added to bag`);
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
  } else {
    renderCart();
  }
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  const countEl = document.getElementById('cartCount');

  const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
  countEl.textContent = totalQty;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="cart-empty">Your bag is empty. Start adding some heat 🔥</p>`;
    totalEl.textContent = '$0.00';
    return;
  }

  itemsEl.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div class="ci-thumb" style="background:${c.palette[1]}22;">${shoeSVG(c.shoe, c.palette)}</div>
      <div class="ci-info">
        <div class="ci-name">${c.name}</div>
        <div class="ci-price">${formatPKR(c.price * c.qty)}</div>
        <div class="ci-qty">
          <button data-id="${c.id}" data-action="dec">−</button>
          <span>${c.qty}</span>
          <button data-id="${c.id}" data-action="inc">+</button>
        </div>
        <div class="ci-remove" data-id="${c.id}" data-action="remove">Remove</div>
      </div>
    </div>
  `).join('');

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  totalEl.textContent = formatPKR(total);

  // Bind qty/remove buttons
  itemsEl.querySelectorAll('[data-action]').forEach(el => {
    el.addEventListener('click', () => {
      const id = parseInt(el.dataset.id);
      const action = el.dataset.action;
      if (action === 'inc') changeQty(id, 1);
      if (action === 'dec') changeQty(id, -1);
      if (action === 'remove') removeFromCart(id);
    });
  });
}

// ── CART DRAWER OPEN/CLOSE ──
const cartDrawer  = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('open');
}
function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('open');
}

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('Your bag is empty!');
    return;
  }
  showToast('Checkout is coming soon — stay tuned! 🚀');
});

// ── TOAST ──
let toastTimeout;
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fas fa-circle-check"></i> ${msg}`;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ── MOBILE NAV ──
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── NEWSLETTER FORM ──
document.getElementById('newsForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('newsEmail').value.trim();
  const status = document.getElementById('newsStatus');
  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRx.test(email)) {
    status.textContent = '⚠ Please enter a valid email.';
    status.style.color = '#ff8a65';
    return;
  }
  status.textContent = '✅ Subscribed! Check your inbox for your code.';
  status.style.color = '#4ade80';
  e.target.reset();
});

// ── NAVBAR SCROLL EFFECT ──
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.style.boxShadow = window.scrollY > 20 ? '0 4px 20px rgba(0,0,0,.06)' : 'none';
}, { passive: true });

// ── INIT ──
renderProducts();
renderCart();
