const { API_BASE, initThemeToggle, addToCart, updateCartBadge } = window.NassayehApp;

const detailsContainer = document.getElementById('partnerDetailsContainer');
const menuGrid = document.getElementById('partnerMenuGrid');

async function loadPartnerDetails() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  if (!id) {
    detailsContainer.innerHTML = '<p style="color:var(--text-muted);">No partner ID specified.</p>';
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/partners/${encodeURIComponent(id)}`);
    const data = await res.json();

    if (!res.ok) {
      detailsContainer.innerHTML = `<p style="color:var(--text-muted);">${data.error || 'Partner not found.'}</p>`;
      return;
    }

    document.title = `${data.name} | نصاية Nassayeh Delivery`;

    detailsContainer.innerHTML = `
      <div class="details-hero">
        <img class="details-img" src="${data.img || 'images/watermarked_img_5563143827673391890.jpg'}" alt="${data.name}" />
        <div>
          <span class="hero-badge">${data.tag} • ${data.category.toUpperCase()}</span>
          <h1 style="font-size:2rem; font-weight:800; margin:10px 0;">${data.name}</h1>
          <p style="color:var(--text-secondary); margin-bottom:16px;">${data.description}</p>
          <div class="badge-row">
            <span class="info-pill">★ ${data.rating} Rating</span>
            <span class="info-pill">⏱ ${data.deliveryTime}</span>
            <span class="info-pill">${data.deliveryFee === 0 ? 'Free Delivery' : 'Delivery EGP ' + data.deliveryFee}</span>
          </div>
          <p style="font-size:0.92rem; color:var(--text-muted); margin-top:12px;">
            <strong>Location:</strong> ${data.address}
          </p>
        </div>
      </div>
    `;

    const items = data.items || [];
    if (!items.length) {
      menuGrid.innerHTML = '<p style="color:var(--text-muted);">No menu items listed for this partner yet.</p>';
      return;
    }

    menuGrid.innerHTML = items
      .map(
        (item) => `
      <article class="menu-card">
        <div class="menu-card-top">
          <img class="menu-thumb" src="${item.img || data.img || 'images/watermarked_img_5563143827673391890.jpg'}" onerror="this.onerror=null;this.src='images/watermarked_img_590108393723704665.jpg';" alt="${item.name}" />
          <div class="menu-info">
            <div class="menu-store">${data.name}</div>
            <h4>${item.name}</h4>
          </div>
        </div>
        <p class="menu-desc">${item.desc || ''}</p>
        <div class="menu-bottom">
          <span class="price">EGP ${item.price}</span>
          <button
            type="button"
            class="btn-primary detail-add-btn"
            data-id="${item._id || item.name}"
            data-name="${item.name}"
            data-store="${data.name}"
            data-price="${item.price}"
            style="padding:8px 16px; font-size:0.86rem;"
          >+ Add to Cart</button>
        </div>
      </article>
    `
      )
      .join('');
  } catch (err) {
    detailsContainer.innerHTML = '<p style="color:var(--text-muted);">Failed to fetch partner details.</p>';
  }
}

document.body.addEventListener('click', (e) => {
  const btn = e.target.closest('.detail-add-btn');
  if (!btn) return;
  addToCart({
    id: btn.dataset.id,
    name: btn.dataset.name,
    storeName: btn.dataset.store,
    price: Number(btn.dataset.price)
  });
});

initThemeToggle();
updateCartBadge();
loadPartnerDetails();
