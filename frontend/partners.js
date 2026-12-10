const { API_BASE, initThemeToggle, updateCartBadge } = window.NassayehApp;

const grid = document.getElementById('allPartnersGrid');
const searchInput = document.getElementById('listingSearch');
const categorySelect = document.getElementById('listingCategory');
const freeOnlyCheckbox = document.getElementById('freeDeliveryOnly');
const resultsCount = document.getElementById('resultsCount');

async function loadAllPartners() {
  const params = new URLSearchParams();
  if (categorySelect.value !== 'all') params.set('category', categorySelect.value);
  if (searchInput.value.trim()) params.set('search', searchInput.value.trim());
  if (freeOnlyCheckbox.checked) params.set('freeDelivery', 'true');

  const query = params.toString() ? `?${params.toString()}` : '';
  grid.innerHTML = '<p style="color:var(--text-muted);">Loading partners...</p>';

  try {
    const res = await fetch(`${API_BASE}/partners${query}`);
    if (!res.ok) throw new Error('Failed to load partners');
    const partners = await res.json();

    resultsCount.textContent = `${partners.length} partner${partners.length === 1 ? '' : 's'} found`;

    if (!partners.length) {
      grid.innerHTML =
        '<p style="color:var(--text-muted); grid-column:1/-1;">No partners match your filters.</p>';
      return;
    }

    grid.innerHTML = partners
      .map(
        (p) => `
      <article class="partner-card">
        <div class="card-img-box">
          <img src="${p.img || 'images/watermarked_img_5563143827673391890.jpg'}" onerror="this.onerror=null;this.src='images/watermarked_img_590108393723704665.jpg';" alt="${p.name}" />
          <span class="card-tag">${p.tag}</span>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3>${p.name}</h3>
            <span class="rating-badge">${p.rating} ★</span>
          </div>
          <div class="card-meta">${p.address}</div>
          <p style="font-size:0.86rem; color:var(--text-secondary); margin:8px 0 12px;">${p.description}</p>
          <div class="card-footer">
            <span class="fee-text">${p.deliveryFee === 0 ? 'Free Delivery' : 'Delivery EGP ' + p.deliveryFee} • ${p.deliveryTime}</span>
            <a href="partner-details.html?id=${p._id}" class="btn-primary" style="padding:8px 14px; font-size:0.85rem;">View Details</a>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  } catch (err) {
    grid.innerHTML =
      '<p style="color:var(--text-muted); grid-column:1/-1;">Error connecting to the API server.</p>';
  }
}

initThemeToggle();
updateCartBadge();
loadAllPartners();

searchInput.addEventListener('input', loadAllPartners);
categorySelect.addEventListener('change', loadAllPartners);
freeOnlyCheckbox.addEventListener('change', loadAllPartners);
