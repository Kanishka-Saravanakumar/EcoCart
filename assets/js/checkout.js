/* ==========================================================================
   EcoCart — Checkout Form Validation & Order Confirmation UI
   NOTE FOR DEVELOPERS:
   In the standalone static frontend, orders are stored locally in browser
   localStorage (no real payment is processed). For real MySQL/WooCommerce
   orders and payment gateways, activate the custom WordPress theme inside:
     wp-theme/ecocart-theme/
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { escapeHTML, showToast, updateCartBadge, ICONS } = window.EcoCartUI;
  const store = window.EcoCartStore;
  const mount = document.getElementById('checkoutMount');
  if (!mount) return;

  function renderConfirmation(order) {
    mount.innerHTML = `
      <div class="card-panel confirmation-card">
        <div class="confirm-icon" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <span class="badge badge--olive" style="margin-bottom:0.85rem;">Order Confirmed</span>
        <h2 style="font-size:clamp(1.8rem,3.4vw,2.4rem);">Thank you, ${escapeHTML(order.customer.fullName.split(' ')[0])}!</h2>
        <p style="color:var(--text-muted);margin-top:0.6rem;">
          Your order has been received and is being prepared in plastic-free packaging. A summary is saved under your account orders.
        </p>

        <div class="order-meta-grid">
          <div>
            <div class="order-meta-label">Order Number</div>
            <div class="order-meta-val">${escapeHTML(order.id)}</div>
          </div>
          <div>
            <div class="order-meta-label">Payment Method</div>
            <div class="order-meta-val">${escapeHTML(order.paymentMethod)}</div>
          </div>
          <div>
            <div class="order-meta-label">Order Total</div>
            <div class="order-meta-val">${store.formatINR(order.total)}</div>
          </div>
        </div>

        <div style="text-align:left;margin-bottom:1.5rem;padding:1.1rem 1.25rem;border-radius:var(--radius-md);background:var(--off-white);border:1px solid var(--border);">
          <h3 style="font-family:var(--font-sans);font-size:0.9rem;font-weight:700;margin-bottom:0.35rem;color:var(--dark);">Delivery Address</h3>
          <p style="font-size:0.9rem;color:var(--text-muted);">
            ${escapeHTML(order.customer.fullName)} · ${escapeHTML(order.customer.phone)}<br>
            ${escapeHTML(order.customer.address)}, ${escapeHTML(order.customer.city)}, ${escapeHTML(order.customer.state)} – ${escapeHTML(order.customer.pincode)}
          </p>
        </div>

        <div style="text-align:left;margin-bottom:1.75rem;">
          <h3 style="font-family:var(--font-sans);font-size:0.95rem;font-weight:700;margin-bottom:0.75rem;">Order Summary</h3>
          <div style="display:flex;flex-direction:column;gap:0.65rem;">
            ${order.items.map(i => `
              <div style="display:flex;justify-content:space-between;font-size:0.92rem;color:var(--text-muted);">
                <span>${escapeHTML(i.name)} (${escapeHTML(i.variant)}) × ${i.qty}</span>
                <strong style="color:var(--dark);">${store.formatINR(i.lineTotal)}</strong>
              </div>
            `).join('')}
          </div>
        </div>

        <div style="display:flex;gap:0.8rem;justify-content:center;flex-wrap:wrap;">
          <a href="account.html" class="btn btn--primary">Track in My Account</a>
          <a href="shop.html" class="btn btn--outline">Continue Shopping</a>
        </div>
      </div>
    `;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderCheckout() {
    const totals = store.getCartTotals();
    if (!totals.items.length) {
      mount.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon" aria-hidden="true">${ICONS.bag}</div>
          <h2>Your cart is empty</h2>
          <p>Add sustainable essentials to your cart before proceeding to checkout.</p>
          <a href="shop.html" class="btn btn--primary btn--lg">Browse Shop</a>
        </div>
      `;
      return;
    }

    const profile = store.getProfile();

    mount.innerHTML = `
      <form id="checkoutForm" class="checkout-layout" novalidate>
        <div class="card-panel" style="display:flex;flex-direction:column;gap:1.65rem;">
          <div>
            <h2 style="font-size:1.45rem;margin-bottom:1rem;">Contact &amp; Delivery Details</h2>
            <div class="form-grid-2" style="gap:1rem;">
              <div class="form-group">
                <label class="form-label" for="coName">Full Name *</label>
                <input type="text" id="coName" class="form-control" placeholder="Full name" value="${escapeHTML(profile.name)}" autocomplete="name" required>
                <span class="form-error">Please enter your full name.</span>
              </div>
              <div class="form-group">
                <label class="form-label" for="coEmail">Email Address *</label>
                <input type="email" id="coEmail" class="form-control" placeholder="you@example.com" value="${escapeHTML(profile.email)}" autocomplete="email" required>
                <span class="form-error">Please enter a valid email address.</span>
              </div>
              <div class="form-group">
                <label class="form-label" for="coPhone">Mobile Number *</label>
                <input type="tel" id="coPhone" class="form-control" placeholder="+91 98765 43210" value="${escapeHTML(profile.phone)}" autocomplete="tel" required>
                <span class="form-error">Enter a valid 10-digit Indian phone number.</span>
              </div>
              <div class="form-group">
                <label class="form-label" for="coPincode">PIN Code *</label>
                <input type="text" id="coPincode" class="form-control" maxlength="6" placeholder="560038" value="${escapeHTML(profile.pincode)}" autocomplete="postal-code" required>
                <span class="form-error">Enter a valid 6-digit PIN code.</span>
              </div>
            </div>

            <div class="form-group" style="margin-top:1rem;">
              <label class="form-label" for="coAddress">Street Address &amp; Landmark *</label>
              <input type="text" id="coAddress" class="form-control" placeholder="Flat / House no., street, area, landmark" value="${escapeHTML(profile.address)}" autocomplete="street-address" required>
              <span class="form-error">Please enter your delivery address.</span>
            </div>

            <div class="form-grid-2" style="margin-top:1rem;gap:1rem;">
              <div class="form-group">
                <label class="form-label" for="coCity">City *</label>
                <input type="text" id="coCity" class="form-control" value="${escapeHTML(profile.city)}" autocomplete="address-level2" required>
                <span class="form-error">Please enter your city.</span>
              </div>
              <div class="form-group">
                <label class="form-label" for="coState">State *</label>
                <input type="text" id="coState" class="form-control" value="${escapeHTML(profile.state)}" autocomplete="address-level1" required>
                <span class="form-error">Please enter your state.</span>
              </div>
            </div>

            <div class="form-group" style="margin-top:1rem;">
              <label class="form-label" for="coNotes">Order Notes (Optional)</label>
              <textarea id="coNotes" rows="2" class="form-control" placeholder="Delivery instructions, gate code, or gift note..."></textarea>
            </div>
          </div>

          <div>
            <h2 style="font-size:1.45rem;margin-bottom:0.85rem;">Payment Method</h2>
            <div class="payment-options">
              <label class="payment-option">
                <input type="radio" name="paymentMethod" value="UPI (GPay / PhonePe / BHIM)" checked>
                <div>
                  <strong style="display:block;font-size:0.95rem;">UPI — Google Pay, PhonePe, Paytm, BHIM</strong>
                  <span style="font-size:0.82rem;color:var(--text-soft);">Fast, zero-fee instant bank transfer</span>
                </div>
              </label>
              <label class="payment-option">
                <input type="radio" name="paymentMethod" value="Cash on Delivery">
                <div>
                  <strong style="display:block;font-size:0.95rem;">Cash on Delivery (COD)</strong>
                  <span style="font-size:0.82rem;color:var(--text-soft);">Pay with cash or UPI upon delivery</span>
                </div>
              </label>
              <label class="payment-option">
                <input type="radio" name="paymentMethod" value="Card / NetBanking">
                <div>
                  <strong style="display:block;font-size:0.95rem;">Credit / Debit Card &amp; NetBanking</strong>
                  <span style="font-size:0.82rem;color:var(--text-soft);">Handled securely by your payment gateway at checkout</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        <aside class="summary-card" aria-label="Order summary">
          <h2>Order Summary</h2>
          <div style="display:flex;flex-direction:column;gap:0.85rem;padding-bottom:0.85rem;border-bottom:1px solid var(--border);">
            ${totals.items.map(item => `
              <div class="checkout-mini-item">
                <img src="${escapeHTML(item.product.image)}" alt="${escapeHTML(item.product.name)}">
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:600;color:var(--dark);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHTML(item.product.name)}</div>
                  <div style="font-size:0.8rem;color:var(--text-soft);">${escapeHTML(item.variant)} × ${item.qty}</div>
                </div>
                <strong>${store.formatINR(item.lineTotal)}</strong>
              </div>
            `).join('')}
          </div>

          <div class="summary-row">
            <span>Subtotal</span>
            <strong>${store.formatINR(totals.subtotal)}</strong>
          </div>
          ${totals.discount > 0 ? `
            <div class="summary-row summary-row--discount">
              <span>Discount (${escapeHTML(totals.appliedPromo.code)})</span>
              <strong>−${store.formatINR(totals.discount)}</strong>
            </div>
          ` : ''}
          <div class="summary-row">
            <span>Plastic-Free Shipping</span>
            <strong>${totals.shipping === 0 ? 'Free' : store.formatINR(totals.shipping)}</strong>
          </div>
          <div class="summary-total">
            <span>Total (Incl. GST)</span>
            <span>${store.formatINR(totals.total)}</span>
          </div>

          <button type="submit" class="btn btn--primary btn--lg btn--block">Place Order — ${store.formatINR(totals.total)}</button>
          <a href="cart.html" class="btn btn--outline btn--sm btn--block">← Return to Cart</a>

          <div style="display:flex;flex-direction:column;gap:0.45rem;padding-top:0.75rem;border-top:1px solid var(--border);font-size:0.8rem;color:var(--text-soft);">
            <div style="display:flex;align-items:center;gap:0.5rem;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--forest)" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              <span>Protected SSL Checkout</span>
            </div>
            <div style="display:flex;align-items:center;gap:0.5rem;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--forest)" stroke-width="2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
              <span>100% Plastic-Free Kraft Packaging</span>
            </div>
            <div style="display:flex;align-items:center;gap:0.5rem;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--forest)" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              <span>7-Day Easy Replacement Policy</span>
            </div>
          </div>
        </aside>
      </form>
    `;

    const form = document.getElementById('checkoutForm');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const fullName = document.getElementById('coName').value.trim();
      const email = document.getElementById('coEmail').value.trim();
      const phoneRaw = document.getElementById('coPhone').value.replace(/\D/g, '');
      const pincode = document.getElementById('coPincode').value.trim();
      const address = document.getElementById('coAddress').value.trim();
      const city = document.getElementById('coCity').value.trim();
      const state = document.getElementById('coState').value.trim();
      const notes = document.getElementById('coNotes').value.trim();
      const paymentMethod = form.querySelector('input[name="paymentMethod"]:checked')?.value || 'UPI';

      function toggleErr(id, invalid) {
        const grp = document.getElementById(id)?.closest('.form-group');
        grp?.classList.toggle('has-error', invalid);
        grp?.querySelector('.form-control')?.classList.toggle('is-invalid', invalid);
      }

      const checks = [
        ['coName', fullName.length < 2],
        ['coEmail', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)],
        ['coPhone', phoneRaw.length < 10],
        ['coPincode', !/^\d{6}$/.test(pincode)],
        ['coAddress', address.length < 6],
        ['coCity', city.length < 2],
        ['coState', state.length < 2]
      ];

      let hasError = false;
      checks.forEach(([id, invalid]) => {
        toggleErr(id, invalid);
        if (invalid) hasError = true;
      });

      if (hasError) {
        showToast('Please check the highlighted fields', 'error');
        return;
      }

      const currentTotals = store.getCartTotals();
      const order = {
        id: 'ECO-' + Math.floor(100000 + Math.random() * 900000),
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        status: 'Confirmed',
        paymentMethod,
        total: currentTotals.total,
        subtotal: currentTotals.subtotal,
        discount: currentTotals.discount,
        shipping: currentTotals.shipping,
        customer: { fullName, email, phone: phoneRaw, address, city, state, pincode, notes },
        items: currentTotals.items.map(i => ({
          id: i.id,
          name: i.product.name,
          variant: i.variant,
          qty: i.qty,
          lineTotal: i.lineTotal
        }))
      };

      store.saveOrder(order);
      store.clearCart();
      updateCartBadge(false);
      showToast('Order placed successfully!');
      renderConfirmation(order);
    });
  }

  renderCheckout();
});
