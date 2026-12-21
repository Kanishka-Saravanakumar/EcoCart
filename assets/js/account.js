/* ==========================================================================
   EcoCart — My Account (Demo Profile, Local Order History & Wishlist)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { escapeHTML, renderProductCard, showToast } = window.EcoCartUI;
  const store = window.EcoCartStore;

  // Tab Switching
  const tabBtns = document.querySelectorAll('.account-tab-btn');
  const panels = document.querySelectorAll('.account-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-account-tab');
      tabBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      panels.forEach(p => p.classList.toggle('is-active', p.getAttribute('data-account-panel') === target));
    });
  });

  // Load Profile
  const profile = store.getProfile();
  const fieldMap = {
    accName: 'name',
    accEmail: 'email',
    accPhone: 'phone',
    accAddress: 'address',
    accCity: 'city',
    accState: 'state',
    accPincode: 'pincode'
  };

  Object.entries(fieldMap).forEach(([elId, key]) => {
    const el = document.getElementById(elId);
    if (el) el.value = profile[key] || '';
  });

  const profileForm = document.getElementById('accountProfileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', e => {
      e.preventDefault();
      const updated = {};
      Object.entries(fieldMap).forEach(([elId, key]) => {
        updated[key] = (document.getElementById(elId)?.value || '').trim();
      });
      store.saveProfile(updated);
      showToast('Demo profile updated in browser');
    });
  }

  // Render Demo Order History
  const ordersMount = document.getElementById('accountOrdersMount');
  function renderOrders() {
    if (!ordersMount) return;
    const orders = store.getOrders();
    if (!orders.length) {
      ordersMount.innerHTML = `
        <div class="empty-state">
          <h3>No demo orders yet</h3>
          <p>Place a demonstration order at checkout to see it appear here in your local order history.</p>
          <a href="shop.html" class="btn btn--primary">Browse Products</a>
        </div>
      `;
      return;
    }

    ordersMount.innerHTML = orders.map(order => `
      <div class="order-card">
        <div class="order-card-head">
          <div>
            <strong style="color:var(--dark);">${escapeHTML(order.id)}</strong>
            <div style="font-size:0.82rem;color:var(--text-soft);">Placed on ${escapeHTML(order.date)} · ${escapeHTML(order.paymentMethod)}</div>
          </div>
          <span class="badge badge--demo">${escapeHTML(order.status)}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:0.4rem;font-size:0.9rem;color:var(--text-muted);">
          ${order.items.map(i => `<div>${escapeHTML(i.name)} (${escapeHTML(i.variant)}) × ${i.qty} — <strong>${store.formatINR(i.lineTotal)}</strong></div>`).join('')}
        </div>
        <div style="padding-top:0.65rem;border-top:1px solid var(--border);display:flex;justify-content:space-between;font-weight:700;">
          <span>Total</span>
          <span>${store.formatINR(order.total)}</span>
        </div>
      </div>
    `).join('');
  }

  // Render Wishlist
  const wishlistMount = document.getElementById('accountWishlistMount');
  function renderWishlist() {
    if (!wishlistMount) return;
    const ids = store.getWishlist();
    const items = ids.map(id => store.getProductById(id)).filter(Boolean);
    if (!items.length) {
      wishlistMount.innerHTML = `
        <div class="empty-state">
          <h3>Your wishlist is empty</h3>
          <p>Tap the heart icon on any product to save it here while browsing.</p>
          <a href="shop.html" class="btn btn--primary">Explore Shop</a>
        </div>
      `;
      return;
    }
    wishlistMount.innerHTML = `<div class="product-grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr));">${items.map(renderProductCard).join('')}</div>`;
  }

  renderOrders();
  renderWishlist();
  window.addEventListener('ecocart:wishlist-updated', renderWishlist);
});
