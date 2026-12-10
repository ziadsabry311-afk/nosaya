const API_BASE =
  window.location.protocol === 'file:' || window.location.port === '5500'
    ? 'http://localhost:5000/api'
    : '/api';

const TRACK_STAGES = [
  { title: 'Order Confirmed', desc: 'Store received your order and started verification.' },
  { title: 'Preparing Items', desc: 'Kitchen or store team is packing your items fresh.' },
  { title: 'Rider on the Way', desc: 'Captain Karim is 1.4 km away on Stanley Bridge.' },
  { title: 'Delivered', desc: 'Order handed over safely. Enjoy your meal!' }
];

const state = {
  theme: 'light',
  category: 'all',
  search: '',
  partners: [],
  cart: [],
  promoApplied: false,
  activeOrder: null
};

try {
  const savedTheme = localStorage.getItem('talabgo_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') state.theme = savedTheme;
  const savedCart = JSON.parse(localStorage.getItem('talabgo_cart') || '[]');
  if (Array.isArray(savedCart)) state.cart = savedCart;
} catch (e) {}

const rootEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');
const partnersGrid = document.getElementById('partnersGrid');
const popularMenuGrid = document.getElementById('popularMenuGrid');
const categoryPills = document.getElementById('categoryPills');
const heroSearchForm = document.getElementById('heroSearchForm');
const searchInput = document.getElementById('searchInput');
const heroCategorySelect = document.getElementById('heroCategorySelect');
const cartCount = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');
const menuModal = document.getElementById('menuModal');
const toastEl = document.getElementById('toast');

function saveCart() {
  try {
    localStorage.setItem('talabgo_cart', JSON.stringify(state.cart));
  } catch (e) {}
}

function applyTheme(theme) {
  state.theme = theme;
  rootEl.setAttribute('data-theme', theme);
  if (themeIcon) themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  if (themeLabel) themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
  try {
    localStorage.setItem('talabgo_theme', theme);
  } catch (e) {}
}

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

async function fetchPartners() {
  try {
    const params = new URLSearchParams();
    if (state.category && state.category !== 'all') params.set('category', state.category);
    if (state.search && state.search.trim()) params.set('search', state.search.trim());

    const query = params.toString() ? `?${params.toString()}` : '';
    const res = await fetch(`${API_BASE}/partners${query}`);
    if (!res.ok) throw new Error('Failed to load partners');
    state.partners = await res.json();
    renderPartners();
  } catch (err) {
    if (partnersGrid) {
      partnersGrid.innerHTML =
        '<p style="color:var(--text-muted); grid-column:1/-1;">Unable to load partners from the server. Make sure the backend is running.</p>';
    }
  }
}

async function fetchInitialPopularMenu() {
  try {
    const res = await fetch(`${API_BASE}/partners`);
    if (!res.ok) throw new Error('Failed to load menu');
    const allPartners = await res.json();
    renderPopularMenu(allPartners);
  } catch (err) {
    if (popularMenuGrid) {
      popularMenuGrid.innerHTML =
        '<p style="color:var(--text-muted); grid-column:1/-1;">Unable to load menu items.</p>';
    }
  }
}

function renderPartners() {
  if (!partnersGrid) return;
  const list = state.partners.slice(0, 6);

  if (!list.length) {
    partnersGrid.innerHTML =
      '<p style="color:var(--text-muted); grid-column:1/-1;">No matching restaurants or stores found. Try clearing your search.</p>';
    return;
  }

  partnersGrid.innerHTML = list
    .map(
      (p) => `
    <article class="partner-card">
      <div class="card-img-box">
        <img src="${p.img || 'images/watermarked_img_5563143827673391890.jpg'}" onerror="this.onerror=null;this.src='images/watermarked_img_590108393723704665.jpg';" alt="${p.name}" />
        <span class="card-tag">${p.tag}</span>
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3><a href="partner-details.html?id=${p._id}" class="card-title-link">${p.name}</a></h3>
          <span class="rating-badge">${p.rating} ★</span>
        </div>
        <div class="card-meta">Delivery in ${p.deliveryTime}</div>
        <div class="card-footer">
          <span class="fee-text">${p.deliveryFee === 0 ? 'Free Delivery' : 'Delivery EGP ' + p.deliveryFee}</span>
          <div style="display:flex; gap:8px;">
            <a href="partner-details.html?id=${p._id}" class="btn-secondary">Details</a>
            <button type="button" class="btn-secondary view-menu-btn" data-id="${p._id}">Menu</button>
          </div>
        </div>
      </div>
    </article>
  `
    )
    .join('');
}

function renderPopularMenu(allPartners) {
  if (!popularMenuGrid) return;
  const items = allPartners
    .filter((p) => Array.isArray(p.items) && p.items.length > 0)
    .slice(0, 12)
    .map((p) => ({
      ...p.items[0],
      partnerId: p._id,
      storeName: p.name,
      img: p.items[0].img || p.img || 'images/watermarked_img_5563143827673391890.jpg'
    }));

  if (!items.length) {
    popularMenuGrid.innerHTML = '<p style="color:var(--text-muted);">No menu items available yet.</p>';
    return;
  }

  popularMenuGrid.innerHTML = items
    .map(
      (item) => `
    <article class="menu-card">
      <div class="menu-card-top">
        <img class="menu-thumb" src="${item.img}" onerror="this.onerror=null;this.src='images/watermarked_img_590108393723704665.jpg';" alt="${item.name}" />
        <div class="menu-info">
          <div class="menu-store">${item.storeName}</div>
          <h4>${item.name}</h4>
        </div>
      </div>
      <p class="menu-desc">${item.desc || ''}</p>
      <div class="menu-bottom">
        <span class="price">EGP ${item.price}</span>
        <button
          type="button"
          class="btn-primary add-item-btn"
          data-id="${item._id || item.name}"
          data-name="${item.name}"
          data-store="${item.storeName}"
          data-price="${item.price}"
          style="padding:8px 16px; font-size:0.86rem;"
        >+ Add to Cart</button>
      </div>
    </article>
  `
    )
    .join('');
}

function addToCart(itemObj) {
  const existing = state.cart.find((c) => c.id === itemObj.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...itemObj, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`Added "${itemObj.name}" to cart`);
}

function updateQty(itemId, delta) {
  const idx = state.cart.findIndex((c) => c.id === itemId);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  if (cartCount) cartCount.textContent = totalQty;

  const container = document.getElementById('cartItemsContainer');
  if (!container) return;

  if (!state.cart.length) {
    container.innerHTML =
      '<p style="color:var(--text-muted); text-align:center; margin-top:32px;">Your cart is empty. Add items from any restaurant or store.</p>';
  } else {
    container.innerHTML = state.cart
      .map(
        (item) => `
      <div class="cart-item">
        <div>
          <strong style="display:block; font-size:0.95rem;">${item.name}</strong>
          <span style="font-size:0.82rem; color:var(--text-muted);">${item.storeName} • EGP ${item.price}</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
          <span style="font-weight:700; min-width:20px; text-align:center;">${item.qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
        </div>
      </div>
    `
      )
      .join('');
  }

  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery = subtotal > 0 ? 20 : 0;
  const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal + delivery - discount);

  document.getElementById('subtotalVal').textContent = `EGP ${subtotal}`;
  document.getElementById('deliveryVal').textContent = `EGP ${delivery}`;
  document.getElementById('discountRow').style.display = discount > 0 ? 'flex' : 'none';
  document.getElementById('discountVal').textContent = `-EGP ${discount}`;
  document.getElementById('totalVal').textContent = `EGP ${total}`;
}

async function fetchOrderByCode(code) {
  try {
    const cleanCode = code.trim().startsWith('#') ? code.trim() : '#' + code.trim();
    const res = await fetch(`${API_BASE}/orders?orderCode=${encodeURIComponent(cleanCode)}`);
    if (!res.ok) throw new Error('Failed to fetch order');
    const orders = await res.json();
    if (!orders.length) {
      state.activeOrder = null;
      renderTracking(cleanCode);
      showToast(`Order ${cleanCode} not found`);
      return;
    }
    state.activeOrder = orders[0];
    renderTracking();
  } catch (err) {
    showToast('Could not connect to tracking service');
  }
}

function renderTracking(notFoundCode) {
  const stepsEl = document.getElementById('trackingSteps');
  const summaryEl = document.getElementById('trackingSummary');
  if (!stepsEl || !summaryEl) return;

  if (!state.activeOrder) {
    stepsEl.innerHTML = '';
    summaryEl.innerHTML = `
      <div>
        <strong>${notFoundCode || 'No Order Selected'}</strong>
        <span style="display:block; font-size:0.86rem; color:var(--text-secondary);">Order not found in database. Place a new order or try #TG-4829.</span>
      </div>
      <a href="orders.html" class="btn-secondary">View All Orders</a>
    `;
    return;
  }

  const stageIdx = Math.max(
    0,
    TRACK_STAGES.findIndex((s) => s.title === state.activeOrder.status)
  );

  stepsEl.innerHTML = TRACK_STAGES.map((st, idx) => {
    const cls = idx < stageIdx ? 'done' : idx === stageIdx ? 'active' : '';
    return `
      <div class="step-card ${cls}">
        <div class="step-num">Step 0${idx + 1}</div>
        <h4>${st.title}</h4>
        <p>${st.desc}</p>
      </div>
    `;
  }).join('');

  const current = TRACK_STAGES[stageIdx];
  const eta = stageIdx === 3 ? 'Arrived' : `${(3 - stageIdx) * 8 + 4} mins remaining`;
  summaryEl.innerHTML = `
    <div>
      <strong>Order ${state.activeOrder.orderCode} • ${state.activeOrder.customerName}</strong>
      <span style="display:block; font-size:0.86rem; color:var(--text-secondary);">Status: ${current.title} • Total: EGP ${state.activeOrder.total}</span>
    </div>
    <div style="font-weight:700; color:var(--accent);">${eta}</div>
  `;
}

function openStoreModal(partnerId) {
  const p = state.partners.find((x) => x._id === partnerId);
  if (!p) return;
  document.getElementById('modalTitle').textContent = p.name;
  document.getElementById('modalSubtitle').textContent = `${p.tag} • ${p.rating} ★ • ${p.deliveryTime}`;
  document.getElementById('modalMenuList').innerHTML = (p.items || [])
    .map(
      (item) => `
    <div class="cart-item" style="padding:16px; gap:14px;">
      <img src="${item.img || p.img || 'images/watermarked_img_5563143827673391890.jpg'}" alt="${item.name}" style="width:64px; height:64px; border-radius:10px; object-fit:cover; flex-shrink:0;" />
      <div style="flex:1;">
        <strong style="display:block; font-size:1rem;">${item.name}</strong>
        <span style="display:block; font-size:0.85rem; color:var(--text-secondary); margin:4px 0;">${item.desc || ''}</span>
        <strong style="color:var(--accent);">EGP ${item.price}</strong>
      </div>
      <button
        type="button"
        class="btn-primary add-item-btn"
        data-id="${item._id || item.name}"
        data-name="${item.name}"
        data-store="${p.name}"
        data-price="${item.price}"
        style="padding:8px 16px; font-size:0.86rem; flex-shrink:0;"
      >+ Add</button>
    </div>
  `
    )
    .join('');
  overlay.classList.add('open');
  menuModal.classList.add('open');
}

function closeAllOverlays() {
  if (overlay) overlay.classList.remove('open');
  if (cartDrawer) cartDrawer.classList.remove('open');
  if (menuModal) menuModal.classList.remove('open');
}

// Event Listeners
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    applyTheme(state.theme === 'light' ? 'dark' : 'light');
  });
}

const locationBtn = document.getElementById('locationBtn');
if (locationBtn) {
  locationBtn.addEventListener('click', () => {
    showToast('Delivering to Alexandria, EG (Smouha / Stanley)');
  });
}

const openCartBtn = document.getElementById('openCartBtn');
if (openCartBtn) {
  openCartBtn.addEventListener('click', () => {
    overlay.classList.add('open');
    cartDrawer.classList.add('open');
  });
}

const closeCartBtn = document.getElementById('closeCartBtn');
if (closeCartBtn) closeCartBtn.addEventListener('click', closeAllOverlays);

const closeModalBtn = document.getElementById('closeModalBtn');
if (closeModalBtn) closeModalBtn.addEventListener('click', closeAllOverlays);

if (overlay) overlay.addEventListener('click', closeAllOverlays);

if (categoryPills) {
  categoryPills.addEventListener('click', (e) => {
    const btn = e.target.closest('.pill-btn');
    if (!btn) return;
    categoryPills.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.category = btn.dataset.cat;
    fetchPartners();
  });
}

if (heroSearchForm) {
  heroSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.search = searchInput.value;
    state.category = heroCategorySelect.value;
    categoryPills.querySelectorAll('.pill-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.cat === state.category);
    });
    fetchPartners();
    document.getElementById('restaurants').scrollIntoView({ behavior: 'smooth' });
  });
}

document.body.addEventListener('click', (e) => {
  const viewBtn = e.target.closest('.view-menu-btn');
  if (viewBtn) {
    openStoreModal(viewBtn.dataset.id);
    return;
  }
  const addBtn = e.target.closest('.add-item-btn');
  if (addBtn) {
    addToCart({
      id: addBtn.dataset.id,
      name: addBtn.dataset.name,
      storeName: addBtn.dataset.store,
      price: Number(addBtn.dataset.price)
    });
    return;
  }
  const qtyBtn = e.target.closest('.qty-btn');
  if (qtyBtn) {
    updateQty(qtyBtn.dataset.id, qtyBtn.dataset.action === 'inc' ? 1 : -1);
  }
});

const applyPromoBtn = document.getElementById('applyPromoBtn');
if (applyPromoBtn) {
  applyPromoBtn.addEventListener('click', () => {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    if (code === 'TALAB10') {
      state.promoApplied = true;
      renderCart();
      showToast('Promo code TALAB10 applied (10% off)');
    } else {
      showToast('Invalid promo code. Try TALAB10');
    }
  });
}

const placeOrderBtn = document.getElementById('placeOrderBtn');
if (placeOrderBtn) {
  placeOrderBtn.addEventListener('click', async () => {
    if (!state.cart.length) {
      showToast('Add at least one item to your cart first');
      return;
    }

    const customerName = document.getElementById('cartCustomerName').value.trim();
    const phone = document.getElementById('cartCustomerPhone').value.trim();
    const deliveryAddress = document.getElementById('cartCustomerAddress').value.trim();

    if (!customerName || !phone || !deliveryAddress) {
      showToast('Please enter your name, phone, and delivery address');
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          deliveryAddress,
          items: state.cart.map((i) => ({
            name: i.name,
            storeName: i.storeName,
            price: i.price,
            qty: i.qty
          })),
          deliveryFee: 20,
          promoCode: state.promoApplied ? 'TALAB10' : ''
        })
      });

      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Could not place order');
        return;
      }

      state.activeOrder = data;
      state.cart = [];
      state.promoApplied = false;
      saveCart();
      document.getElementById('trackOrderInput').value = data.orderCode;
      renderCart();
      renderTracking();
      closeAllOverlays();
      showToast(`Order ${data.orderCode} saved to database!`);
      document.getElementById('tracking').scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      showToast('Network error while placing order');
    }
  });
}

const trackOrderBtn = document.getElementById('trackOrderBtn');
if (trackOrderBtn) {
  trackOrderBtn.addEventListener('click', () => {
    const val = document.getElementById('trackOrderInput').value.trim();
    if (!val) return;
    fetchOrderByCode(val);
  });
}

const advanceStepBtn = document.getElementById('advanceStepBtn');
if (advanceStepBtn) {
  advanceStepBtn.addEventListener('click', async () => {
    if (!state.activeOrder || !state.activeOrder._id) {
      showToast('Track an existing order first');
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/orders/${state.activeOrder._id}/advance`, {
        method: 'PATCH'
      });
      if (!res.ok) throw new Error('Failed to advance');
      state.activeOrder = await res.json();
      renderTracking();
      showToast(`Order ${state.activeOrder.orderCode} updated to: ${state.activeOrder.status}`);
    } catch (err) {
      showToast('Could not update order status');
    }
  });
}

// Init
applyTheme(state.theme);
renderCart();
fetchPartners();
fetchInitialPopularMenu();
fetchOrderByCode('#TG-4829');
