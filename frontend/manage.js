const { API_BASE, initThemeToggle, showToast } = window.NassayehApp;

const form = document.getElementById('partnerForm');
const formHeading = document.getElementById('formHeading');
const partnerIdInput = document.getElementById('partnerId');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const tableBody = document.getElementById('manageTableBody');
const manageCount = document.getElementById('manageCount');

let cachedPartners = [];

async function loadPartnersTable() {
  tableBody.innerHTML = '<tr><td colspan="5" style="color:var(--text-muted);">Loading...</td></tr>';
  try {
    const res = await fetch(`${API_BASE}/partners`);
    if (!res.ok) throw new Error('Failed to load');
    cachedPartners = await res.json();
    manageCount.textContent = `${cachedPartners.length} total`;

    if (!cachedPartners.length) {
      tableBody.innerHTML = '<tr><td colspan="5" style="color:var(--text-muted);">No partners found.</td></tr>';
      return;
    }

    tableBody.innerHTML = cachedPartners
      .map(
        (p) => `
      <tr>
        <td>
          <strong>${p.name}</strong>
          <div style="font-size:0.78rem; color:var(--text-muted);">${p.tag}</div>
        </td>
        <td>${p.category}</td>
        <td>${p.deliveryFee === 0 ? 'Free' : 'EGP ' + p.deliveryFee}</td>
        <td>${p.rating} ★</td>
        <td>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn-secondary edit-btn" data-id="${p._id}" style="padding:6px 12px; font-size:0.82rem;">Edit</button>
            <button type="button" class="btn-danger delete-btn" data-id="${p._id}">Delete</button>
          </div>
        </td>
      </tr>
    `
      )
      .join('');
  } catch (err) {
    tableBody.innerHTML = '<tr><td colspan="5" style="color:var(--text-muted);">Error loading partners.</td></tr>';
  }
}

function resetForm() {
  form.reset();
  partnerIdInput.value = '';
  formHeading.textContent = 'Add New Partner';
  cancelEditBtn.style.display = 'none';
}

function startEdit(id) {
  const p = cachedPartners.find((item) => item._id === id);
  if (!p) return;
  partnerIdInput.value = p._id;
  document.getElementById('partnerName').value = p.name;
  document.getElementById('partnerCategory').value = p.category;
  document.getElementById('partnerTag').value = p.tag;
  document.getElementById('partnerRating').value = p.rating;
  document.getElementById('partnerFee').value = p.deliveryFee;
  document.getElementById('partnerTime').value = p.deliveryTime;
  document.getElementById('partnerImg').value = p.img || '';
  document.getElementById('partnerAddress').value = p.address;
  document.getElementById('partnerDesc').value = p.description;

  const firstItem = Array.isArray(p.items) && p.items.length ? p.items[0] : null;
  document.getElementById('sampleItemName').value = firstItem ? firstItem.name : '';
  document.getElementById('sampleItemPrice').value = firstItem ? firstItem.price : '';

  formHeading.textContent = `Edit Partner: ${p.name}`;
  cancelEditBtn.style.display = 'inline-flex';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = partnerIdInput.value.trim();

  const itemName = document.getElementById('sampleItemName').value.trim();
  const itemPrice = document.getElementById('sampleItemPrice').value.trim();

  const payload = {
    name: document.getElementById('partnerName').value.trim(),
    category: document.getElementById('partnerCategory').value,
    tag: document.getElementById('partnerTag').value.trim(),
    rating: Number(document.getElementById('partnerRating').value),
    deliveryFee: Number(document.getElementById('partnerFee').value),
    deliveryTime: document.getElementById('partnerTime').value.trim(),
    img: document.getElementById('partnerImg').value.trim(),
    address: document.getElementById('partnerAddress').value.trim(),
    description: document.getElementById('partnerDesc').value.trim()
  };

  if (itemName && itemPrice !== '') {
    const existing = cachedPartners.find((p) => p._id === id);
    const restItems = existing && Array.isArray(existing.items) ? existing.items.slice(1) : [];
    payload.items = [
      { name: itemName, desc: 'House specialty item', price: Number(itemPrice) },
      ...restItems
    ];
  }

  try {
    const url = id ? `${API_BASE}/partners/${id}` : `${API_BASE}/partners`;
    const method = id ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'Failed to save partner');
      return;
    }

    showToast(id ? 'Partner updated!' : 'New partner added!');
    resetForm();
    loadPartnersTable();
  } catch (err) {
    showToast('Network error while saving partner');
  }
});

cancelEditBtn.addEventListener('click', resetForm);

tableBody.addEventListener('click', async (e) => {
  const editBtn = e.target.closest('.edit-btn');
  if (editBtn) {
    startEdit(editBtn.dataset.id);
    return;
  }

  const delBtn = e.target.closest('.delete-btn');
  if (delBtn) {
    const id = delBtn.dataset.id;
    try {
      const res = await fetch(`${API_BASE}/partners/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Failed to delete');
        return;
      }
      showToast('Partner deleted');
      if (partnerIdInput.value === id) resetForm();
      loadPartnersTable();
    } catch (err) {
      showToast('Network error while deleting');
    }
  }
});

initThemeToggle();
loadPartnersTable();
