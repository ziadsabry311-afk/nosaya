window.NassayehApp = (() => {
  const API_BASE =
    window.location.protocol === 'file:' || window.location.port === '5500'
      ? 'http://localhost:5000/api'
      : '/api';

  function getTheme() {
    try {
      const saved = localStorage.getItem('talabgo_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
    try {
      localStorage.setItem('talabgo_theme', theme);
    } catch (e) {}
  }

  function initThemeToggle() {
    let current = getTheme();
    applyTheme(current);
    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        current = current === 'light' ? 'dark' : 'light';
        applyTheme(current);
      });
    }
  }

  function showToast(msg) {
    const toastEl = document.getElementById('toast');
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  function getCart() {
    try {
      const saved = JSON.parse(localStorage.getItem('talabgo_cart') || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch (e) {
      return [];
    }
  }

  function addToCart(itemObj) {
    const cart = getCart();
    const existing = cart.find((c) => c.id === itemObj.id);
    if (existing) existing.qty += 1;
    else cart.push({ ...itemObj, qty: 1 });
    try {
      localStorage.setItem('talabgo_cart', JSON.stringify(cart));
    } catch (e) {}
    updateCartBadge();
    showToast(`Added "${itemObj.name}" to cart`);
  }

  function updateCartBadge() {
    const badge = document.getElementById('cartCount');
    if (!badge) return;
    const totalQty = getCart().reduce((sum, i) => sum + i.qty, 0);
    badge.textContent = totalQty;
  }

  return {
    API_BASE,
    initThemeToggle,
    showToast,
    getCart,
    addToCart,
    updateCartBadge
  };
})();
