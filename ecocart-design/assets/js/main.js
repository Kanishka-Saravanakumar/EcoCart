/* ==========================================================================
   EcoCart — Shared Layout & UI Utilities
   Injects consistent Header, Mobile Drawer, Search Modal, and Footer.
   ========================================================================== */

(function () {
  const ICONS = {
    logo: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    search: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    user: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21a7 7 0 0 0-14 0"/><circle cx="12" cy="8" r="4"/></svg>`,
    bag: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>`,
    menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
    close: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    heart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
    check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
    info: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`
  };

  const NAV_LINKS = [
    { href: 'index.html', id: 'home', label: 'Home' },
    { href: 'shop.html', id: 'shop', label: 'Shop' },
    { href: 'categories.html', id: 'categories', label: 'Categories' },
    { href: 'about.html', id: 'about', label: 'About Us' },
    { href: 'contact.html', id: 'contact', label: 'Contact' }
  ];

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderHeader(activePage) {
    const mount = document.getElementById('site-header-mount');
    if (!mount) return;

    const navHTML = NAV_LINKS.map(link => `
      <a href="${link.href}" class="nav-link${activePage === link.id ? ' is-active' : ''}">${link.label}</a>
    `).join('');

    const mobileNavHTML = [
      ...NAV_LINKS,
      { href: 'account.html', id: 'account', label: 'My Account' },
      { href: 'cart.html', id: 'cart', label: 'Shopping Cart' }
    ].map(link => `
      <a href="${link.href}" class="mobile-nav-link${activePage === link.id ? ' is-active' : ''}">
        <span>${link.label}</span>
        ${ICONS.arrowRight}
      </a>
    `).join('');

    mount.innerHTML = `
      <div class="announcement-bar">
        Free plastic-free shipping on orders over <strong>₹999</strong> &nbsp;•&nbsp; Demo code <strong>GREEN10</strong> for 10% off &nbsp;•&nbsp; <a href="shop.html">Shop essentials</a>
      </div>
      <header class="site-header" id="siteHeader">
        <div class="container header-inner">
          <a href="index.html" class="brand" aria-label="EcoCart Home">
            <span class="brand-mark">${ICONS.logo}</span>
            <span class="brand-name">EcoCart</span>
          </a>

          <nav class="primary-nav" aria-label="Primary Navigation">
            ${navHTML}
          </nav>

          <div class="header-actions">
            <button type="button" class="icon-btn" id="openSearchBtn" aria-label="Search products">
              ${ICONS.search}
            </button>
            <a href="account.html" class="icon-btn" aria-label="My Account">
              ${ICONS.user}
            </a>
            <a href="cart.html" class="icon-btn" aria-label="Shopping Cart">
              ${ICONS.bag}
              <span class="cart-badge" id="headerCartBadge" data-count="0">0</span>
            </a>
            <button type="button" class="icon-btn menu-toggle" id="openMenuBtn" aria-label="Open menu" aria-expanded="false">
              ${ICONS.menu}
            </button>
          </div>
        </div>
      </header>

      <div class="drawer-backdrop" id="drawerBackdrop"></div>
      <aside class="mobile-drawer" id="mobileDrawer" aria-label="Mobile Navigation" aria-hidden="true">
        <div class="mobile-drawer-head">
          <a href="index.html" class="brand">
            <span class="brand-mark">${ICONS.logo}</span>
            <span class="brand-name">EcoCart</span>
          </a>
          <button type="button" class="icon-btn" id="closeMenuBtn" aria-label="Close menu">
            ${ICONS.close}
          </button>
        </div>
        <nav class="mobile-nav-list">
          ${mobileNavHTML}
        </nav>
        <div class="mobile-drawer-foot">
          <a href="shop.html" class="btn btn--primary btn--block">Explore Shop</a>
          <p style="font-size:0.78rem;color:var(--text-soft);text-align:center;">Frontend Demo Store • INR Prices</p>
        </div>
      </aside>

      <div class="search-modal" id="searchModal" role="dialog" aria-modal="true" aria-label="Search EcoCart products" aria-hidden="true">
        <div class="search-modal-panel">
          <div class="search-input-row">
            ${ICONS.search}
            <input type="search" id="globalSearchInput" placeholder="Search bamboo, copper bottle, soap, totes..." autocomplete="off">
            <button type="button" class="icon-btn" id="closeSearchBtn" aria-label="Close search">
              ${ICONS.close}
            </button>
          </div>
          <div class="search-results" id="globalSearchResults"></div>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById('site-footer-mount');
    if (!mount) return;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand brand--light">
                <span class="brand-mark">${ICONS.logo}</span>
                <span class="brand-name">EcoCart</span>
              </a>
              <p class="footer-bio">
                Thoughtful, plastic-free everyday essentials designed for modern Indian homes. Crafted to replace disposables with objects worth keeping.
              </p>
              <p class="footer-tagline">Shop Green. Live Clean.</p>
            </div>

            <div>
              <h3 class="footer-heading">Shop</h3>
              <ul class="footer-links">
                <li><a href="shop.html">All Products</a></li>
                <li><a href="categories.html">Browse Categories</a></li>
                <li><a href="shop.html?category=kitchen">Kitchen Essentials</a></li>
                <li><a href="shop.html?category=personal-care">Personal Care</a></li>
                <li><a href="shop.html?category=gifts">Starter Kits &amp; Gifts</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Company</h3>
              <ul class="footer-links">
                <li><a href="about.html">About Us</a></li>
                <li><a href="contact.html">Contact Us</a></li>
                <li><a href="account.html">My Account</a></li>
                <li><a href="cart.html">Shopping Cart</a></li>
                <li><a href="checkout.html">Checkout</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Contact (Demo)</h3>
              <div class="footer-contact-list">
                <span>hello@ecocart-demo.example</span>
                <span>+91 80 4123 0000 (Sample)</span>
                <span>Indiranagar, Bengaluru, India</span>
                <span style="font-size:0.8rem;opacity:0.75;">Frontend preview ready for WooCommerce integration.</span>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} EcoCart — Sustainable Shopping Store.</span>
            <span>Demo storefront (localStorage cart) • No real payments processed.</span>
          </div>
        </div>
      </footer>
    `;
  }

  function renderToastContainer() {
    if (document.getElementById('toastContainer')) return;
    const div = document.createElement('div');
    div.id = 'toastContainer';
    div.className = 'toast-container';
    div.setAttribute('aria-live', 'polite');
    document.body.appendChild(div);
  }

  function showToast(message, type = 'success') {
    renderToastContainer();
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast${type === 'error' ? ' toast--error' : ''}`;
    toast.innerHTML = `${type === 'error' ? ICONS.info : ICONS.check}<span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function updateCartBadge(bump = false) {
    const badge = document.getElementById('headerCartBadge');
    if (!badge || !window.EcoCartStore) return;
    const count = window.EcoCartStore.getCartCount();
    badge.textContent = count;
    badge.setAttribute('data-count', String(count));
    if (bump && count > 0) {
      badge.classList.remove('is-bump');
      void badge.offsetWidth;
      badge.classList.add('is-bump');
      setTimeout(() => badge.classList.remove('is-bump'), 280);
    }
  }

  function renderProductCard(product) {
    const wishlisted = window.EcoCartStore.isWishlisted(product.id);
    const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
    const badgeHTML = (product.badges || []).slice(0, 1).map(b => {
      const cls = b.includes('Save') ? 'badge--sale' : (b === 'Best Seller' ? 'badge--forest' : 'badge--surface');
      return `<span class="badge ${cls}">${escapeHTML(b)}</span>`;
    }).join('');

    return `
      <article class="product-card" data-product-id="${escapeHTML(product.id)}">
        <div class="product-media">
          <div class="product-badges">${badgeHTML}</div>
          <button type="button" class="wishlist-btn${wishlisted ? ' is-active' : ''}"
                  data-wishlist-id="${escapeHTML(product.id)}"
                  aria-label="${wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}">
            ${ICONS.heart}
          </button>
          <a href="product.html?id=${encodeURIComponent(product.id)}" aria-label="${escapeHTML(product.name)}">
            <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">
          </a>
          <button type="button" class="product-quick-add" data-add-cart="${escapeHTML(product.id)}">
            ${ICONS.plus} Quick Add
          </button>
        </div>
        <div class="product-body">
          <div class="product-cat">${escapeHTML(product.categoryLabel)}</div>
          <h3 class="product-title">
            <a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a>
          </h3>
          <div class="product-rating" aria-label="Rated ${product.rating} out of 5">
            <span class="stars" aria-hidden="true">${stars}</span>
            <span>${product.rating.toFixed(1)} (${product.reviewCount})</span>
          </div>
          <div class="product-footer">
            <div class="price-group">
              <span class="price-current">${window.EcoCartStore.formatINR(product.price)}</span>
              ${product.comparePrice ? `<span class="price-compare">${window.EcoCartStore.formatINR(product.comparePrice)}</span>` : ''}
            </div>
            <button type="button" class="product-add-mobile" data-add-cart="${escapeHTML(product.id)}" aria-label="Add ${escapeHTML(product.name)} to cart">
              ${ICONS.plus}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function initInteractions() {
    // Scroll shadow
    const header = document.getElementById('siteHeader');
    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // Mobile drawer
    const openMenuBtn = document.getElementById('openMenuBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    const backdrop = document.getElementById('drawerBackdrop');

    function setDrawer(open) {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      if (openMenuBtn) openMenuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (openMenuBtn) openMenuBtn.addEventListener('click', () => setDrawer(true));
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', () => setDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));

    // Global Search Modal
    const openSearchBtn = document.getElementById('openSearchBtn');
    const closeSearchBtn = document.getElementById('closeSearchBtn');
    const searchModal = document.getElementById('searchModal');
    const searchInput = document.getElementById('globalSearchInput');
    const searchResults = document.getElementById('globalSearchResults');

    function renderSearchResults(query) {
      if (!searchResults) return;
      const q = (query || '').trim().toLowerCase();
      const all = window.ECOCART_PRODUCTS || [];
      const matches = q
        ? all.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.shortDesc.toLowerCase().includes(q)
          )
        : all.slice(0, 5);

      if (!matches.length) {
        searchResults.innerHTML = `<div class="search-empty">No products found for "<strong>${escapeHTML(query)}</strong>". Try searching for bamboo, copper, or tote.</div>`;
        return;
      }

      searchResults.innerHTML = matches.map(p => `
        <a href="product.html?id=${encodeURIComponent(p.id)}" class="search-result-item">
          <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}">
          <div class="search-result-meta">
            <div class="search-result-title">${escapeHTML(p.name)}</div>
            <div class="search-result-sub">${escapeHTML(p.categoryLabel)}</div>
          </div>
          <div class="search-result-price">${window.EcoCartStore.formatINR(p.price)}</div>
        </a>
      `).join('');
    }

    function setSearch(open) {
      if (!searchModal) return;
      searchModal.classList.toggle('is-open', open);
      searchModal.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        renderSearchResults(searchInput ? searchInput.value : '');
        setTimeout(() => searchInput && searchInput.focus(), 60);
      }
    }

    if (openSearchBtn) openSearchBtn.addEventListener('click', () => setSearch(true));
    if (closeSearchBtn) closeSearchBtn.addEventListener('click', () => setSearch(false));
    if (searchModal) {
      searchModal.addEventListener('click', e => {
        if (e.target === searchModal) setSearch(false);
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', e => renderSearchResults(e.target.value));
      searchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          const val = searchInput.value.trim();
          if (val) window.location.href = `shop.html?q=${encodeURIComponent(val)}`;
        }
      });
    }

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        setDrawer(false);
        setSearch(false);
      }
    });

    // Global delegated clicks: Add to Cart & Wishlist
    document.addEventListener('click', e => {
      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        const id = addBtn.getAttribute('data-add-cart');
        const product = window.EcoCartStore.getProductById(id);
        if (product && window.EcoCartStore.addToCart(id, 1)) {
          updateCartBadge(true);
          showToast(`Added "${product.name}" to your cart`);
        }
        return;
      }

      const wishBtn = e.target.closest('[data-wishlist-id]');
      if (wishBtn) {
        const id = wishBtn.getAttribute('data-wishlist-id');
        const added = window.EcoCartStore.toggleWishlist(id);
        document.querySelectorAll(`[data-wishlist-id="${id}"]`).forEach(btn => {
          btn.classList.toggle('is-active', added);
          btn.setAttribute('aria-label', added ? 'Remove from wishlist' : 'Add to wishlist');
        });
        showToast(added ? 'Saved to your wishlist (demo)' : 'Removed from wishlist');
      }
    });

    // Newsletter forms (any page)
    document.querySelectorAll('[data-newsletter-form]').forEach(form => {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const feedback = form.querySelector('.newsletter-feedback');
        const email = (input?.value || '').trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!valid) {
          if (feedback) {
            feedback.textContent = 'Please enter a valid email address.';
            feedback.className = 'newsletter-feedback is-error';
          }
          input?.focus();
          return;
        }

        if (feedback) {
          feedback.textContent = 'Thank you for subscribing! (Demo preview — no email was actually sent or stored.)';
          feedback.className = 'newsletter-feedback is-success';
        }
        form.reset();
        showToast('Subscribed to demo newsletter');
      });
    });

    window.addEventListener('ecocart:cart-updated', () => updateCartBadge(false));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const activePage = document.body.getAttribute('data-page') || '';
    renderHeader(activePage);
    renderFooter();
    renderToastContainer();
    initInteractions();
    updateCartBadge(false);
  });

  window.EcoCartUI = {
    ICONS,
    escapeHTML,
    showToast,
    updateCartBadge,
    renderProductCard
  };
})();
