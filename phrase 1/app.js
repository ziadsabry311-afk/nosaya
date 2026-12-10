const PARTNERS = [
      {
        id: 'smash-house',
        name: 'Smash House Grill',
        category: 'restaurants',
        tag: 'Burgers & Fries',
        rating: '4.9',
        time: '20–30 min',
        fee: 15,
        img: 'images/watermarked_img_5563143827673391890.jpg',
        items: [
          { id: 'sh-1', name: 'Double Smash Cheddar Burger', desc: 'Brioche bun, aged cheddar, house sauce & crispy fries', price: 245 },
          { id: 'sh-2', name: 'Truffle Mushroom Melt', desc: 'Caramelized onions, Swiss cheese & garlic aioli', price: 270 }
        ]
      },
      {
        id: 'fresh-mart',
        name: 'FreshMart Groceries',
        category: 'groceries',
        tag: 'Supermarket',
        rating: '4.8',
        time: '15–25 min',
        fee: 10,
        img: 'images/watermarked_img_12092682456555022923.jpg',
        items: [
          { id: 'fm-1', name: 'Organic Produce & Bread Bundle', desc: 'Sourdough loaf, vine tomatoes, greens & fresh fruit', price: 320 },
          { id: 'fm-2', name: 'Breakfast Dairy Pack', desc: 'Free-range eggs, fresh milk & artisan butter', price: 185 }
        ]
      },
      {
        id: 'napoli-wood',
        name: 'Napoli Wood-Fired',
        category: 'pizza',
        tag: 'Italian Pizza',
        rating: '4.9',
        time: '25–35 min',
        fee: 20,
        img: 'images/watermarked_img_13286372136986940647.jpg',
        items: [
          { id: 'nw-1', name: 'Classic Margherita DOC', desc: 'San Marzano tomatoes, fior di latte & fresh basil', price: 230 },
          { id: 'nw-2', name: 'Pepperoni Hot Honey', desc: 'Crispy beef pepperoni, mozzarella & chili honey', price: 275 }
        ]
      },
      {
        id: 'kyoto-slate',
        name: 'Kyoto Slate Sushi',
        category: 'sushi',
        tag: 'Japanese',
        rating: '4.7',
        time: '30–40 min',
        fee: 25,
        img: 'images/watermarked_img_15854756210919395023.jpg',
        items: [
          { id: 'ks-1', name: 'Salmon & California Combo (12 pcs)', desc: '4 salmon nigiri, 8 California maki, ginger & wasabi', price: 390 },
          { id: 'ks-2', name: 'Crispy Spicy Tuna Roll', desc: '8 pcs with sesame, avocado & spicy mayo', price: 260 }
        ]
      },
      {
        id: 'roast-crumb',
        name: 'Roast & Crumb Bakery',
        category: 'coffee',
        tag: 'Coffee & Pastry',
        rating: '4.9',
        time: '15–20 min',
        fee: 0,
        img: 'images/watermarked_img_8572603571648149714.jpg',
        items: [
          { id: 'rc-1', name: 'Flat White & Butter Croissant', desc: 'Double-shot specialty espresso with warm flaky croissant', price: 145 },
          { id: 'rc-2', name: 'Iced Spanish Latte', desc: 'Rich espresso over cold milk and condensed cream', price: 115 }
        ]
      },
      {
        id: 'feast-box',
        name: 'نصاية Feast Hub',
        category: 'restaurants',
        tag: 'Group Meals',
        rating: '4.8',
        time: '25–35 min',
        fee: 0,
        img: 'images/watermarked_img_590108393723704665.jpg',
        items: [
          { id: 'fb-1', name: 'Weekend Sharing Box', desc: '2 smash burgers, 1 margherita pizza & fresh sides', price: 620 },
          { id: 'fb-2', name: 'Family Pizza & Salad Deal', desc: '2 artisan pizzas with garden salad & drinks', price: 495 }
        ]
      }
    ];

    const TRACK_STAGES = [
      { title: 'Order Confirmed', desc: 'Store received your order and started verification.' },
      { title: 'Preparing Items', desc: 'Kitchen or store team is packing your items fresh.' },
      { title: 'Rider on the Way', desc: 'Captain Karim is 1.4 km away on Stanley Bridge.' },
      { title: 'Delivered', desc: 'Order handed over safely. Enjoy your meal!' }
    ];

    let state = {
      theme: 'light',
      category: 'all',
      search: '',
      cart: [],
      promoApplied: false,
      activeOrderId: '#TG-4829',
      trackStep: 2
    };

    try {
      const savedTheme = localStorage.getItem('talabgo_theme');
      if (savedTheme === 'dark' || savedTheme === 'light') state.theme = savedTheme;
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

    function applyTheme(theme) {
      state.theme = theme;
      rootEl.setAttribute('data-theme', theme);
      themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
      themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
      try { localStorage.setItem('talabgo_theme', theme); } catch (e) {}
    }

    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add('show');
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2600);
    }

    function renderPartners() {
      const q = state.search.trim().toLowerCase();
      const list = PARTNERS.filter(p => {
        const matchCat = state.category === 'all' || p.category === state.category;
        const matchSearch = !q || p.name.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q) || p.items.some(i => i.name.toLowerCase().includes(q));
        return matchCat && matchSearch;
      });

      if (!list.length) {
        partnersGrid.innerHTML = '<p style="color:var(--text-muted); grid-column:1/-1;">No matching restaurants or stores found. Try clearing your search.</p>';
        return;
      }

      partnersGrid.innerHTML = list.map(p => `
        <article class="partner-card">
          <div class="card-img-box">
            <img src="${p.img}" alt="${p.name}" />
            <span class="card-tag">${p.tag}</span>
          </div>
          <div class="card-body">
            <div class="card-title-row">
              <h3>${p.name}</h3>
              <span class="rating-badge">${p.rating} ★</span>
            </div>
            <div class="card-meta">Delivery in ${p.time}</div>
            <div class="card-footer">
              <span class="fee-text">${p.fee === 0 ? 'Free Delivery' : 'Delivery EGP ' + p.fee}</span>
              <button type="button" class="btn-secondary view-menu-btn" data-id="${p.id}">View Menu</button>
            </div>
          </div>
        </article>
      `).join('');
    }

    function renderPopularMenu() {
      const items = PARTNERS.map(p => ({ ...p.items[0], storeName: p.name, img: p.img }));
      popularMenuGrid.innerHTML = items.map(item => `
        <article class="menu-card">
          <div class="menu-card-top">
            <img class="menu-thumb" src="${item.img}" alt="${item.name}" />
            <div class="menu-info">
              <div class="menu-store">${item.storeName}</div>
              <h4>${item.name}</h4>
            </div>
          </div>
          <p class="menu-desc">${item.desc}</p>
          <div class="menu-bottom">
            <span class="price">EGP ${item.price}</span>
            <button type="button" class="btn-primary add-item-btn" data-id="${item.id}" style="padding:8px 16px; font-size:0.86rem;">+ Add to Cart</button>
          </div>
        </article>
      `).join('');
    }

    function findItemById(id) {
      for (const p of PARTNERS) {
        const found = p.items.find(i => i.id === id);
        if (found) return { ...found, storeName: p.name };
      }
      return null;
    }

    function addToCart(itemId) {
      const item = findItemById(itemId);
      if (!item) return;
      const existing = state.cart.find(c => c.id === itemId);
      if (existing) {
        existing.qty += 1;
      } else {
        state.cart.push({ ...item, qty: 1 });
      }
      renderCart();
      showToast(`Added "${item.name}" to cart`);
    }

    function updateQty(itemId, delta) {
      const idx = state.cart.findIndex(c => c.id === itemId);
      if (idx === -1) return;
      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
      renderCart();
    }

    function renderCart() {
      const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
      cartCount.textContent = totalQty;

      const container = document.getElementById('cartItemsContainer');
      if (!state.cart.length) {
        container.innerHTML = '<p style="color:var(--text-muted); text-align:center; margin-top:32px;">Your cart is empty. Add items from any restaurant or store.</p>';
      } else {
        container.innerHTML = state.cart.map(item => `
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
        `).join('');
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

    function renderTracking() {
      const stepsEl = document.getElementById('trackingSteps');
      stepsEl.innerHTML = TRACK_STAGES.map((st, idx) => {
        const cls = idx < state.trackStep ? 'done' : idx === state.trackStep ? 'active' : '';
        return `
          <div class="step-card ${cls}">
            <div class="step-num">Step 0${idx + 1}</div>
            <h4>${st.title}</h4>
            <p>${st.desc}</p>
          </div>
        `;
      }).join('');

      const summaryEl = document.getElementById('trackingSummary');
      const current = TRACK_STAGES[state.trackStep];
      const eta = state.trackStep === 3 ? 'Arrived' : `${(3 - state.trackStep) * 8 + 4} mins remaining`;
      summaryEl.innerHTML = `
        <div>
          <strong>Order ${state.activeOrderId}</strong>
          <span style="display:block; font-size:0.86rem; color:var(--text-secondary);">Status: ${current.title}</span>
        </div>
        <div style="font-weight:700; color:var(--accent);">${eta}</div>
      `;
    }

    function openStoreModal(partnerId) {
      const p = PARTNERS.find(x => x.id === partnerId);
      if (!p) return;
      document.getElementById('modalTitle').textContent = p.name;
      document.getElementById('modalSubtitle').textContent = `${p.tag} • ${p.rating} ★ • ${p.time}`;
      document.getElementById('modalMenuList').innerHTML = p.items.map(item => `
        <div class="cart-item" style="padding:16px;">
          <div>
            <strong style="display:block; font-size:1rem;">${item.name}</strong>
            <span style="display:block; font-size:0.85rem; color:var(--text-secondary); margin:4px 0;">${item.desc}</span>
            <strong style="color:var(--accent);">EGP ${item.price}</strong>
          </div>
          <button type="button" class="btn-primary add-item-btn" data-id="${item.id}" style="padding:8px 16px; font-size:0.86rem; flex-shrink:0;">+ Add</button>
        </div>
      `).join('');
      overlay.classList.add('open');
      menuModal.classList.add('open');
    }

    function closeAllOverlays() {
      overlay.classList.remove('open');
      cartDrawer.classList.remove('open');
      menuModal.classList.remove('open');
    }

    // Event Listeners
    themeToggle.addEventListener('click', () => {
      applyTheme(state.theme === 'light' ? 'dark' : 'light');
    });

    document.getElementById('locationBtn').addEventListener('click', () => {
      showToast('Delivering to Alexandria, EG (Smouha / Stanley)');
    });

    document.getElementById('openCartBtn').addEventListener('click', () => {
      overlay.classList.add('open');
      cartDrawer.classList.add('open');
    });

    document.getElementById('closeCartBtn').addEventListener('click', closeAllOverlays);
    document.getElementById('closeModalBtn').addEventListener('click', closeAllOverlays);
    overlay.addEventListener('click', closeAllOverlays);

    categoryPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.pill-btn');
      if (!btn) return;
      categoryPills.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.category = btn.dataset.cat;
      renderPartners();
    });

    heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.search = searchInput.value;
      state.category = heroCategorySelect.value;
      categoryPills.querySelectorAll('.pill-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.cat === state.category);
      });
      renderPartners();
      document.getElementById('restaurants').scrollIntoView({ behavior: 'smooth' });
    });

    document.body.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('.view-menu-btn');
      if (viewBtn) {
        openStoreModal(viewBtn.dataset.id);
        return;
      }
      const addBtn = e.target.closest('.add-item-btn');
      if (addBtn) {
        addToCart(addBtn.dataset.id);
        return;
      }
      const qtyBtn = e.target.closest('.qty-btn');
      if (qtyBtn) {
        updateQty(qtyBtn.dataset.id, qtyBtn.dataset.action === 'inc' ? 1 : -1);
      }
    });

    document.getElementById('applyPromoBtn').addEventListener('click', () => {
      const code = document.getElementById('promoInput').value.trim().toUpperCase();
      if (code === 'TALAB10') {
        state.promoApplied = true;
        renderCart();
        showToast('Promo code TALAB10 applied (10% off)');
      } else {
        showToast('Invalid promo code. Try TALAB10');
      }
    });

    document.getElementById('placeOrderBtn').addEventListener('click', () => {
      if (!state.cart.length) {
        showToast('Add at least one item to your cart first');
        return;
      }
      const newId = '#TG-' + Math.floor(1000 + Math.random() * 9000);
      state.activeOrderId = newId;
      state.trackStep = 0;
      state.cart = [];
      state.promoApplied = false;
      document.getElementById('trackOrderInput').value = newId;
      renderCart();
      renderTracking();
      closeAllOverlays();
      showToast(`Order ${newId} placed! Tracking live now.`);
      document.getElementById('tracking').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('trackOrderBtn').addEventListener('click', () => {
      const val = document.getElementById('trackOrderInput').value.trim();
      if (!val) return;
      state.activeOrderId = val.startsWith('#') ? val : '#' + val;
      renderTracking();
      showToast(`Showing live status for ${state.activeOrderId}`);
    });

    document.getElementById('advanceStepBtn').addEventListener('click', () => {
      state.trackStep = (state.trackStep + 1) % TRACK_STAGES.length;
      renderTracking();
    });

    // Init
    applyTheme(state.theme);
    renderPartners();
    renderPopularMenu();
    renderCart();
    renderTracking();
