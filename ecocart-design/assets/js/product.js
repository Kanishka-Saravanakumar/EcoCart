/* ==========================================================================
   EcoCart — Product Details Page Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { escapeHTML, renderProductCard, showToast, updateCartBadge, ICONS } = window.EcoCartUI;
  const store = window.EcoCartStore;
  const products = window.ECOCART_PRODUCTS || [];

  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id') || (products[0] && products[0].id);
  const product = store.getProductById(productId) || products[0];

  const mount = document.getElementById('productDetailMount');
  const breadcrumbName = document.getElementById('breadcrumbProductName');
  const relatedGrid = document.getElementById('relatedProductsGrid');

  if (!product || !mount) return;

  document.title = `${product.name} — EcoCart`;
  if (breadcrumbName) breadcrumbName.textContent = product.name;

  let selectedVariant = (product.variants && product.variants[0]) || 'Standard';
  let qty = 1;
  const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];
  const wishlisted = store.isWishlisted(product.id);
  const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
  const discountPct = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  mount.innerHTML = `
    <div class="pdp-grid">
      <div class="pdp-gallery">
        <div class="pdp-main-img">
          <img id="pdpMainImage" src="${escapeHTML(gallery[0])}" alt="${escapeHTML(product.name)}">
        </div>
        <div class="pdp-thumbs">
          ${gallery.map((img, i) => `
            <button type="button" class="pdp-thumb-btn${i === 0 ? ' is-active' : ''}" data-thumb-src="${escapeHTML(img)}" aria-label="View image ${i + 1}">
              <img src="${escapeHTML(img)}" alt="${escapeHTML(product.name)} view ${i + 1}">
            </button>
          `).join('')}
        </div>
      </div>

      <div class="pdp-info">
        <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <a href="shop.html?category=${encodeURIComponent(product.category)}" class="badge badge--olive">${escapeHTML(product.categoryLabel)}</a>
          ${discountPct > 0 ? `<span class="badge badge--sale">${discountPct}% Off</span>` : ''}
          <span class="badge badge--surface" style="border:1px solid var(--border);">${product.stock > 10 ? 'In Stock (Demo)' : 'Low Stock (Demo)'}</span>
        </div>

        <h1 class="pdp-title">${escapeHTML(product.name)}</h1>

        <div class="product-rating" style="margin-bottom:0;">
          <span class="stars">${stars}</span>
          <span><strong>${product.rating.toFixed(1)}</strong> · ${product.reviewCount} sample reviews</span>
        </div>

        <div class="pdp-price-row">
          <span class="pdp-price">${store.formatINR(product.price)}</span>
          ${product.comparePrice ? `<span class="pdp-compare">${store.formatINR(product.comparePrice)}</span>` : ''}
          <span style="font-size:0.84rem;color:var(--text-soft);">Inclusive of taxes (Demo INR)</span>
        </div>

        <p class="pdp-desc">${escapeHTML(product.shortDesc)}</p>

        ${product.variants && product.variants.length ? `
          <div class="pdp-variants">
            <span class="form-label">Select Option: <strong id="selectedVariantLabel">${escapeHTML(selectedVariant)}</strong></span>
            <div class="variant-pills">
              ${product.variants.map((v, i) => `
                <button type="button" class="variant-pill${i === 0 ? ' is-active' : ''}" data-variant="${escapeHTML(v)}">${escapeHTML(v)}</button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="pdp-actions">
          <div class="qty-stepper" aria-label="Quantity selector">
            <button type="button" class="qty-btn" id="pdpQtyMinus" aria-label="Decrease quantity">−</button>
            <span class="qty-value" id="pdpQtyValue">1</span>
            <button type="button" class="qty-btn" id="pdpQtyPlus" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="btn btn--primary btn--lg" id="pdpAddToCartBtn">Add to Cart — ${store.formatINR(product.price)}</button>
          <button type="button" class="pdp-wishlist-btn${wishlisted ? ' is-active' : ''}" data-wishlist-id="${escapeHTML(product.id)}" aria-label="${wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}">
            ${ICONS.heart}
          </button>
        </div>

        <div class="pdp-specs">
          <div class="pdp-spec-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
            <span>Plastic-free kraft packaging</span>
          </div>
          <div class="pdp-spec-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
            <span>Free shipping over ₹999</span>
          </div>
          <div class="pdp-spec-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            <span>7-day easy replacement policy</span>
          </div>
          <div class="pdp-spec-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>
            <span>Responsibly sourced materials</span>
          </div>
        </div>

        <div class="demo-notice">
          ${ICONS.info}
          <div><strong>Demo Notice:</strong> Inventory, reviews, and cart actions run locally in your browser using sample data. Connect WooCommerce to enable live stock and real orders.</div>
        </div>
      </div>
    </div>

    <div class="tabs-wrap">
      <div class="tabs-nav" role="tablist">
        <button type="button" class="tab-btn is-active" data-tab="desc" role="tab" aria-selected="true">Description</button>
        <button type="button" class="tab-btn" data-tab="materials" role="tab" aria-selected="false">Materials &amp; Impact</button>
        <button type="button" class="tab-btn" data-tab="care" role="tab" aria-selected="false">Care &amp; Shipping</button>
      </div>
      <div class="tab-panel is-active" data-panel="desc">
        <p>${escapeHTML(product.description)}</p>
      </div>
      <div class="tab-panel" data-panel="materials">
        <p>Every material is chosen for durability, low environmental footprint, and safe end-of-life disposal:</p>
        <ul>${product.materials.map(m => `<li>${escapeHTML(m)}</li>`).join('')}</ul>
      </div>
      <div class="tab-panel" data-panel="care">
        <p><strong>Care Guide:</strong> ${escapeHTML(product.care)}</p>
        <ul>
          <li>Dispatched within 1–2 business days in 100% plastic-free boxes (sample policy).</li>
          <li>Free standard shipping on orders of ₹999 or more; ₹79 flat rate below ₹999.</li>
        </ul>
      </div>
    </div>
  `;

  // Gallery switcher
  const mainImg = document.getElementById('pdpMainImage');
  mount.querySelectorAll('.pdp-thumb-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      mount.querySelectorAll('.pdp-thumb-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      mainImg.src = btn.getAttribute('data-thumb-src');
    });
  });

  // Variant selector
  const variantLabel = document.getElementById('selectedVariantLabel');
  mount.querySelectorAll('.variant-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      mount.querySelectorAll('.variant-pill').forEach(p => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      selectedVariant = pill.getAttribute('data-variant');
      if (variantLabel) variantLabel.textContent = selectedVariant;
    });
  });

  // Quantity stepper
  const qtyValEl = document.getElementById('pdpQtyValue');
  const addBtn = document.getElementById('pdpAddToCartBtn');
  function syncQty() {
    qtyValEl.textContent = qty;
    addBtn.textContent = `Add to Cart — ${store.formatINR(product.price * qty)}`;
  }
  document.getElementById('pdpQtyMinus').addEventListener('click', () => {
    qty = Math.max(1, qty - 1);
    syncQty();
  });
  document.getElementById('pdpQtyPlus').addEventListener('click', () => {
    qty = Math.min(20, qty + 1);
    syncQty();
  });
  addBtn.addEventListener('click', () => {
    store.addToCart(product.id, qty, selectedVariant);
    updateCartBadge(true);
    showToast(`Added ${qty} × "${product.name}" to cart`);
  });

  // Tabs
  mount.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      mount.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      mount.querySelectorAll('.tab-panel').forEach(p => {
        p.classList.toggle('is-active', p.getAttribute('data-panel') === target);
      });
    });
  });

  // Related Products
  if (relatedGrid) {
    const related = products
      .filter(p => p.id !== product.id)
      .sort((a, b) => (b.category === product.category ? 1 : 0) - (a.category === product.category ? 1 : 0))
      .slice(0, 4);
    relatedGrid.innerHTML = related.map(renderProductCard).join('');
  }
});
