/* ==========================================================================
   EcoCart — WordPress + WooCommerce Frontend JS (assets/js/wp-app.js)
   Handles mobile drawer, live REST product search, and real AJAX MySQL forms.
   ========================================================================== */

(function () {
  function showToast(msg, isError) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const t = document.createElement('div');
    t.className = 'toast' + (isError ? ' toast--error' : '');
    t.textContent = msg;
    container.appendChild(t);
    setTimeout(() => {
      t.classList.add('is-leaving');
      setTimeout(() => t.remove(), 250);
    }, 2800);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const cfg = window.EcoCartWP || {};

    // Scroll shadow
    const header = document.getElementById('siteHeader');
    if (header) {
      window.addEventListener('scroll', () => header.classList.toggle('is-scrolled', window.scrollY > 12), { passive: true });
    }

    // Mobile drawer
    const drawer = document.getElementById('mobileDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const setDrawer = open => {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    document.getElementById('openMenuBtn')?.addEventListener('click', () => setDrawer(true));
    document.getElementById('closeMenuBtn')?.addEventListener('click', () => setDrawer(false));
    backdrop?.addEventListener('click', () => setDrawer(false));

    // Global Search Modal (Queries REAL WooCommerce REST endpoint backed by MySQL)
    const modal = document.getElementById('searchModal');
    const input = document.getElementById('globalSearchInput');
    const results = document.getElementById('globalSearchResults');
    let timer = null;

    const runSearch = async q => {
      if (!results || !cfg.restUrl) return;
      try {
        const res = await fetch(`${cfg.restUrl}search?q=${encodeURIComponent(q || '')}`);
        const data = await res.json();
        if (!Array.isArray(data) || !data.length) {
          results.innerHTML = `<div class="search-empty">No matching products found.</div>`;
          return;
        }
        results.innerHTML = data.map(p => `
          <a href="${p.url}" class="search-result-item">
            <img src="${p.image}" alt="${p.name}">
            <div class="search-result-meta">
              <div class="search-result-title">${p.name}</div>
              <div class="search-result-sub">${p.category}</div>
            </div>
            <div class="search-result-price">${p.price}</div>
          </a>
        `).join('');
      } catch {
        results.innerHTML = `<div class="search-empty">Search is temporarily unavailable.</div>`;
      }
    };

    const setSearch = open => {
      if (!modal) return;
      modal.classList.toggle('is-open', open);
      modal.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        runSearch(input?.value || '');
        setTimeout(() => input?.focus(), 60);
      }
    };

    document.getElementById('openSearchBtn')?.addEventListener('click', () => setSearch(true));
    document.getElementById('closeSearchBtn')?.addEventListener('click', () => setSearch(false));
    modal?.addEventListener('click', e => { if (e.target === modal) setSearch(false); });
    input?.addEventListener('input', e => {
      clearTimeout(timer);
      timer = setTimeout(() => runSearch(e.target.value), 200);
    });

    // Real MySQL Newsletter Form
    document.querySelectorAll('[data-wp-newsletter]').forEach(form => {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const emailEl = form.querySelector('input[type="email"]');
        const feedback = form.querySelector('.newsletter-feedback');
        const fd = new FormData();
        fd.append('action', 'ecocart_newsletter');
        fd.append('nonce', cfg.nonce || '');
        fd.append('email', emailEl?.value.trim() || '');

        try {
          const res = await fetch(cfg.ajaxUrl, { method: 'POST', body: fd });
          const json = await res.json();
          if (json.success) {
            if (feedback) {
              feedback.textContent = json.data.message;
              feedback.className = 'newsletter-feedback is-success';
            }
            form.reset();
            showToast(json.data.message);
          } else {
            if (feedback) {
              feedback.textContent = json.data?.message || 'Please enter a valid email.';
              feedback.className = 'newsletter-feedback is-error';
            }
          }
        } catch {
          showToast('Connection error. Please try again.', true);
        }
      });
    });

    // Real MySQL Contact Form (attach class data-wp-contact on any WP contact form)
    document.querySelectorAll('[data-wp-contact]').forEach(form => {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const fd = new FormData(form);
        fd.append('action', 'ecocart_contact');
        fd.append('nonce', cfg.nonce || '');
        try {
          const res = await fetch(cfg.ajaxUrl, { method: 'POST', body: fd });
          const json = await res.json();
          if (json.success) {
            form.reset();
            showToast(json.data.message);
          } else {
            showToast(json.data?.message || 'Please check all fields.', true);
          }
        } catch {
          showToast('Connection error. Please try again.', true);
        }
      });
    });
  });
})();
