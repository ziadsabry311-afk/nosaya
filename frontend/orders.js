const { API_BASE, initThemeToggle, showToast } = window.NassayehApp;

const partnerSelect = document.getElementById('partnerSelect');
const dishSelect = document.getElementById('dishSelect');
const orderForm = document.getElementById('orderForm');
const ordersTableBody = document.getElementById('ordersTableBody');
const ordersCount = document.getElementById('ordersCount');

let partnersList = [];

async function loadPartnersForSelect() {
  try {
    const res = await fetch(`${API_BASE}/partners`);
    if (!res.ok) throw new Error('Failed to load partners');
    partnersList = await res.json();

    partnerSelect.innerHTML = partnersList
      .map((p) => `<option value="${p._id}">${p.name} (${p.tag})</option>`)
      .join('');

    populateDishes();
  } catch (err) {
    partnerSelect.innerHTML = '<option value="">Unable to load partners</option>';
  }
}

function populateDishes() {
  const selected = partnersList.find((p) => p._id === partnerSelect.value);
  const items = selected && Array.isArray(selected.items) ? selected.items : [];
  if (!items.length) {
    dishSelect.innerHTML = '<option value="">No menu items available</option>';
    return;
  }
  dishSelect.innerHTML = items
    .map(
      (item, idx) =>
        `<option value="${idx}">${item.name} — EGP ${item.price}</option>`
    )
    .join('');
}

async function loadOrders() {
  ordersTableBody.innerHTML = '<tr><td colspan="5" style="color:var(--text-muted);">Loading orders...</td></tr>';
  try {
    const res = await fetch(`${API_BASE}/orders`);
    if (!res.ok) throw new Error('Failed to load orders');
    const orders = await res.json();

    ordersCount.textContent = `${orders.length} order${orders.length === 1 ? '' : 's'}`;

    if (!orders.length) {
      ordersTableBody.innerHTML = '<tr><td colspan="5" style="color:var(--text-muted);">No orders placed yet.</td></tr>';
      return;
    }

    ordersTableBody.innerHTML = orders
      .map((o) => {
        const itemsSummary = (o.items || [])
          .map((i) => `${i.qty}x ${i.name}`)
          .join(', ');
        const isDelivered = o.status === 'Delivered';
        return `
          <tr>
            <td><strong>${o.orderCode}</strong></td>
            <td>
              <strong>${o.customerName}</strong>
              <div style="font-size:0.78rem; color:var(--text-muted);">${o.deliveryAddress}</div>
            </td>
            <td style="font-size:0.85rem;">${itemsSummary}</td>
            <td><strong>EGP ${o.total}</strong></td>
            <td>
              <span class="status-badge ${isDelivered ? 'delivered' : ''}">${o.status}</span>
            </td>
          </tr>
        `;
      })
      .join('');
  } catch (err) {
    ordersTableBody.innerHTML = '<tr><td colspan="5" style="color:var(--text-muted);">Error loading orders.</td></tr>';
  }
}

partnerSelect.addEventListener('change', populateDishes);

orderForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const partner = partnersList.find((p) => p._id === partnerSelect.value);
  const dishIndex = Number(dishSelect.value);
  const dish = partner && partner.items ? partner.items[dishIndex] : null;

  if (!partner || !dish) {
    showToast('Please select a valid partner and dish');
    return;
  }

  const payload = {
    customerName: document.getElementById('customerName').value.trim(),
    phone: document.getElementById('customerPhone').value.trim(),
    deliveryAddress: document.getElementById('deliveryAddress').value.trim(),
    promoCode: document.getElementById('promoCode').value.trim(),
    notes: document.getElementById('orderNotes').value.trim(),
    deliveryFee: partner.deliveryFee ?? 20,
    items: [
      {
        name: dish.name,
        storeName: partner.name,
        price: dish.price,
        qty: Number(document.getElementById('itemQty').value) || 1
      }
    ]
  };

  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'Could not create order');
      return;
    }

    showToast(`Order ${data.orderCode} created!`);
    orderForm.reset();
    document.getElementById('itemQty').value = 1;
    loadOrders();
  } catch (err) {
    showToast('Network error while creating order');
  }
});

initThemeToggle();
loadPartnersForSelect();
loadOrders();
