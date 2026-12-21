/* ==========================================================================
   EcoCart — Homepage Dynamic Sections
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { escapeHTML, renderProductCard } = window.EcoCartUI;
  const products = window.ECOCART_PRODUCTS || [];
  const categories = window.ECOCART_CATEGORIES || [];
  const testimonials = window.ECOCART_TESTIMONIALS || [];

  // 1. Shop by Category
  const catGrid = document.getElementById('homeCategoryGrid');
  if (catGrid) {
    catGrid.innerHTML = categories.map(cat => {
      const count = products.filter(p => p.category === cat.id).length;
      return `
        <a href="shop.html?category=${encodeURIComponent(cat.id)}" class="category-card">
          <div class="category-thumb">
            <img src="${escapeHTML(cat.image)}" alt="${escapeHTML(cat.name)}" loading="lazy">
          </div>
          <div class="category-title">
            <span>${escapeHTML(cat.name)}</span>
            <span aria-hidden="true">→</span>
          </div>
          <div class="category-count">${count} ${count === 1 ? 'item' : 'items'}</div>
        </a>
      `;
    }).join('');
  }

  // 2. Featured Products with Filter Tabs
  const featuredGrid = document.getElementById('homeFeaturedGrid');
  const filterTabs = document.querySelectorAll('#homeFilterTabs .filter-tab');

  function renderFeatured(filter = 'featured') {
    if (!featuredGrid) return;
    const filtered = filter === 'featured'
      ? products.filter(p => p.tags.includes('featured'))
      : products.filter(p => p.tags.includes(filter) || p.category === filter);

    featuredGrid.innerHTML = filtered.slice(0, 8).map(renderProductCard).join('');
  }

  renderFeatured('featured');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderFeatured(tab.getAttribute('data-filter'));
    });
  });

  // 3. Testimonials (Clearly Labelled Demo Content)
  const testimonialsGrid = document.getElementById('homeTestimonialsGrid');
  if (testimonialsGrid) {
    testimonialsGrid.innerHTML = testimonials.map(item => `
      <figure class="testimonial-card">
        <div class="stars" aria-label="${item.rating} out of 5 stars">${'★'.repeat(item.rating)}</div>
        <blockquote class="testimonial-quote">"${escapeHTML(item.quote)}"</blockquote>
        <figcaption class="testimonial-author">
          <span class="author-avatar" aria-hidden="true">${escapeHTML(item.initials)}</span>
          <div>
            <div class="author-name">${escapeHTML(item.name)}</div>
            <div class="author-meta">${escapeHTML(item.city)}</div>
          </div>
        </figcaption>
      </figure>
    `).join('');
  }
});
