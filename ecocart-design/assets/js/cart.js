/* ==========================================================================
   EcoCart — Cart Page Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { escapeHTML, showToast, updateCartBadge, ICONS } = window.EcoCartUI;
  const store = window.EcoCartStore;
  const mount = document.getElementById('cartMount');
  if (!mount) return;

  function renderCart() {
    const totals = store.getCartTotals();

    if (!totals.items.length) {
      mount.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon" aria-hidden="true">${ICONS.bag}</div>
          <h2>Your cart is empty</h2>
          <p>Explore plastic-free essentials crafted for kitchens, bathrooms, and everyday carry.</p>
          <a href="shop.html" class="btn btn--primary btn--lg">Start Shopping</a>
        </div>
      `;
      return;
    }

    const progressPct = Math.min(100, Math.round(((totals.subtotal - totals.discount) / totals.freeShippingThreshold) * 100));
    const shippingText = totals.remainingForFreeShipping === 0
      ? 'You unlocked <strong>free plastic-free shipping!</strong>'
      : `Add <strong>${store.formatINR(totals.remainingForFreeShipping)}</strong> more for free plastic-free shipping.`;

    mount.innerHTML = `
      <div class="cart-layout">
        <div>
          <div class="demo-notice" style="margin-bottom:1.25rem;">
            ${ICONS.info}
            <div><strong>Demo Cart:</strong> Items and totals are saved only in your browser (<code>localStorage</code>). When integrated with WooCommerce, this cart syncs with your live store database.</div>
          </div>

          <div class="cart-list">
            ${totals.items.map(item => `
              <div class="cart-item" data-item-id="${escapeHTML(item.id)}" data-item-variant="${escapeHTML(item.variant)}">
                <a href="product.html?id=${encodeURIComponent(item.id)}" class="cart-item-img">
                  <img src="${escapeHTML(item.product.image)}" alt="${escapeHTML(item.product.name)}">
                </a>
                <div class="cart-item-info">
                  <h3><a href="product.html?id=${encodeURIComponent(item.id)}">${escapeHTML(item.product.name)}</a></h3>
                  <div class="cart-item-meta">${escapeHTML(item.variant)} · ${store.formatINR(item.product.price)} each</div>
                  <div class="cart-item-actions">
                    <div class="qty-stepper">
                      <button type="button" class="qty-btn" data-qty-action="dec" aria-label="Decrease quantity">−</button>
                      <span class="qty-value">${item.qty}</span>
                      <button type="button" class="qty-btn" data-qty-action="inc" aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" class="cart-remove-btn" data-remove-item>Remove</button>
                  </div>
                </div>
                <div class="cart-item-total">${store.formatINR(item.lineTotal)}</div>
              </div>
            `).join('')}
          </div>

          <div style="margin-top:1.5rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;">
            <a href="shop.html" class="btn btn--outline btn--sm">← Continue Shopping</a>
            <button type="button" class="btn btn--outline btn--sm" id="clearCartBtn">Clear Cart</button>
          </div>
        </div>

        <aside class="summary-card" aria-label="Order summary">
          <h2>Order Summary</h2>

          <div class="shipping-meter">
            <div>${shippingText}</div>
            <div class="shipping-bar"><div class="shipping-bar-fill" style="width:${progressPct}%"></div></div>
          </div>

          <form class="promo-form" id="cartPromoForm">
            <label for="promoInput" class="sr-only">Promo code</label>
            <input type="text" id="promoInput" class="form-control" placeholder="Coupon (GREEN10 / ECO100)" value="${totals.appliedPromo ? escapeHTML(totals.appliedPromo.code) : ''}">
            <button type="submit" class="btn btn--outline btn--sm">Apply</button>
          </form>
          ${totals.appliedPromo ? `
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;color:var(--forest);">
              <span>Applied <strong>${escapeHTML(totals.appliedPromo.code)}</strong></span>
              <button type="button" id="removePromoBtn" style="text-decoration:underline;color:var(--danger);">Remove</button>
            </div>
          ` : ''}

          <div class="summary-row">
            <span>Subtotal (${totals.count} ${totals.count === 1 ? 'item' : 'items'})</span>
            <strong>${store.formatINR(totals.subtotal)}</strong>
          </div>
          ${totals.discount > 0 ? `
            <div class="summary-row summary-row--discount">
              <span>Discount</span>
              <strong>−${store.formatINR(totals.discount)}</strong>
            </div>
          ` : ''}
          <div class="summary-row">
            <span>Shipping (Demo)</span>
            <strong>${totals.shipping === 0 ? 'Free' : store.formatINR(totals.shipping)}</strong>
          </div>
          <div class="summary-total">
            <span>Estimated Total</span>
            <span>${store.formatINR(totals.total)}</span>
          </div>

          <a href="checkout.html" class="btn btn--primary btn--lg btn--block">Proceed to Checkout</a>
          <p style="font-size:0.78rem;color:var(--text-soft);text-align:center;">No real payment is charged in this frontend demo.</p>
        </aside>
      </div>
    `;
  }

  mount.addEventListener('click', e => {
    const row = e.target.closest('.cart-item');
    if (row) {
      const id = row.getAttribute('data-item-id');
      const variant = row.getAttribute('data-item-variant');
      const qtyBtn = e.target.closest('[data-qty-action]');
      if (qtyBtn) {
        const current = store.getCart().find(i => i.id === id && i.variant === variant);
        if (!current) return;
        const delta = qtyBtn.getAttribute('data-qty-action') === 'inc' ? 1 : -1;
        store.updateCartQty(id, variant, current.qty + delta);
        updateCartBadge(false);
        renderCart();
        return;
      }
      if (e.target.closest('[data-remove-item]')) {
        store.removeFromCart(id, variant);
        updateCartBadge(false);
        showToast('Item removed from cart');
        renderCart();
        return;
      }
    }

    if (e.target.closest('#clearCartBtn')) {
      store.clearCart();
      updateCartBadge(false);
      showToast('Cart cleared');
      renderCart();
      return;
    }

    if (e.target.closest('#removePromoBtn')) {
      store.clearPromoCode();
      showToast('Coupon removed');
      renderCart();
    }
  });

  mount.addEventListener('submit', e => {
    if (e.target.id === 'cartPromoForm') {
      e.preventDefault();
      const input = document.getElementById('promoInput');
      const res = store.applyPromoCode(input?.value || '');
      showToast(res.message, res.ok ? 'success' : 'error');
      renderCart();
    }
  });

  renderCart();
});
