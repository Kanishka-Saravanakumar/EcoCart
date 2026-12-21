/* ==========================================================================
   EcoCart — Shop Page Filtering, Search & Sorting
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { escapeHTML, renderProductCard } = window.EcoCartUI;
  const { formatINR } = window.EcoCartStore;
  const products = window.ECOCART_PRODUCTS || [];
  const categories = window.ECOCART_CATEGORIES || [];

  const catList = document.getElementById('shopCategoryFilters');
  const grid = document.getElementById('shopProductGrid');
  const searchInput = document.getElementById('shopSearchInput');
  const sortSelect = document.getElementById('shopSortSelect');
  const priceRange = document.getElementById('shopPriceRange');
  const priceVal = document.getElementById('shopPriceVal');
  const countLabel = document.getElementById('shopCountLabel');
  const resetBtn = document.getElementById('shopResetBtn');

  const params = new URLSearchParams(window.location.search);
  const state = {
    category: params.get('category') || 'all',
    query: params.get('q') || '',
    maxPrice: 2000,
    sort: 'featured'
  };

  if (searchInput) searchInput.value = state.query;

  function renderCategoryButtons() {
    if (!catList) return;
    const allBtn = `
      <button type="button" class="filter-cat-btn${state.category === 'all' ? ' is-active' : ''}" data-cat="all">
        <span>All Products</span>
        <span>${products.length}</span>
      </button>
    `;
    const btns = categories.map(cat => {
      const cnt = products.filter(p => p.category === cat.id).length;
      return `
        <button type="button" class="filter-cat-btn${state.category === cat.id ? ' is-active' : ''}" data-cat="${escapeHTML(cat.id)}">
          <span>${escapeHTML(cat.name)}</span>
          <span>${cnt}</span>
        </button>
      `;
    }).join('');
    catList.innerHTML = allBtn + btns;
  }

  function applyFilters() {
    let list = [...products];

    if (state.category !== 'all') {
      list = list.filter(p => p.category === state.category);
    }

    if (state.query.trim()) {
      const q = state.query.trim().toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        (p.badges || []).some(b => b.toLowerCase().includes(q))
      );
    }

    list = list.filter(p => p.price <= state.maxPrice);

    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (state.sort === 'featured') list.sort((a, b) => (b.tags.includes('featured') ? 1 : 0) - (a.tags.includes('featured') ? 1 : 0));

    if (countLabel) {
      countLabel.textContent = `Showing ${list.length} ${list.length === 1 ? 'product' : 'products'}`;
    }

    if (!grid) return;
    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          </div>
          <h3>No matching products found</h3>
          <p>Try broadening your search term, raising the price slider, or selecting All Products.</p>
          <button type="button" class="btn btn--primary" id="inlineResetBtn">Clear Filters</button>
        </div>
      `;
      const inlineBtn = document.getElementById('inlineResetBtn');
      if (inlineBtn) inlineBtn.addEventListener('click', resetFilters);
      return;
    }

    grid.innerHTML = list.map(renderProductCard).join('');
  }

  function resetFilters() {
    state.category = 'all';
    state.query = '';
    state.maxPrice = 2000;
    state.sort = 'featured';
    if (searchInput) searchInput.value = '';
    if (priceRange) priceRange.value = '2000';
    if (priceVal) priceVal.textContent = formatINR(2000);
    if (sortSelect) sortSelect.value = 'featured';
    window.history.replaceState({}, '', 'shop.html');
    renderCategoryButtons();
    applyFilters();
  }

  renderCategoryButtons();
  if (priceVal) priceVal.textContent = formatINR(state.maxPrice);
  applyFilters();

  if (catList) {
    catList.addEventListener('click', e => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.category = btn.getAttribute('data-cat');
      const nextURL = state.category === 'all' ? 'shop.html' : `shop.html?category=${encodeURIComponent(state.category)}`;
      window.history.replaceState({}, '', nextURL);
      renderCategoryButtons();
      applyFilters();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      state.query = e.target.value;
      applyFilters();
    });
  }

  if (priceRange) {
    priceRange.addEventListener('input', e => {
      state.maxPrice = Number(e.target.value);
      if (priceVal) priceVal.textContent = formatINR(state.maxPrice);
      applyFilters();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', e => {
      state.sort = e.target.value;
      applyFilters();
    });
  }

  if (resetBtn) resetBtn.addEventListener('click', resetFilters);
});
