/* ==========================================================================
   EcoCart — Frontend Demo State Manager (localStorage)
   Note: This manages a browser-only demo cart/account. It does NOT submit
   real payments or real WooCommerce orders until connected to WordPress.
   ========================================================================== */

(function () {
  const KEYS = {
    CART: 'ecocart_cart_v1',
    WISHLIST: 'ecocart_wishlist_v1',
    ORDERS: 'ecocart_orders_v1',
    PROMO: 'ecocart_promo_v1',
    PROFILE: 'ecocart_profile_v1'
  };

  const FREE_SHIPPING_THRESHOLD = 999;
  const FLAT_SHIPPING_FEE = 79;

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage may be full or restricted
    }
  }

  function formatINR(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Math.round(amount || 0));
  }

  function getProductById(id) {
    return (window.ECOCART_PRODUCTS || []).find(p => p.id === id) || null;
  }

  function getCategoryById(id) {
    return (window.ECOCART_CATEGORIES || []).find(c => c.id === id) || null;
  }

  /* ---------- Cart ---------- */
  function getCart() {
    return readJSON(KEYS.CART, []);
  }

  function saveCart(cart) {
    writeJSON(KEYS.CART, cart);
    window.dispatchEvent(new CustomEvent('ecocart:cart-updated', { detail: { cart } }));
  }

  function addToCart(productId, qty = 1, variant = null) {
    const product = getProductById(productId);
    if (!product) return false;

    const chosenVariant = variant || (product.variants ? product.variants[0] : 'Standard');
    const cart = getCart();
    const existing = cart.find(item => item.id === productId && item.variant === chosenVariant);

    if (existing) {
      existing.qty = Math.min(20, existing.qty + qty);
    } else {
      cart.push({
        id: product.id,
        variant: chosenVariant,
        qty: Math.max(1, Math.min(20, qty))
      });
    }

    saveCart(cart);
    return true;
  }

  function updateCartQty(productId, variant, qty) {
    let cart = getCart();
    if (qty <= 0) {
      cart = cart.filter(item => !(item.id === productId && item.variant === variant));
    } else {
      cart = cart.map(item =>
        item.id === productId && item.variant === variant
          ? { ...item, qty: Math.min(20, qty) }
          : item
      );
    }
    saveCart(cart);
  }

  function removeFromCart(productId, variant) {
    const cart = getCart().filter(item => !(item.id === productId && item.variant === variant));
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
    localStorage.removeItem(KEYS.PROMO);
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function getPromo() {
    return readJSON(KEYS.PROMO, null);
  }

  function applyPromoCode(codeRaw) {
    const code = (codeRaw || '').trim().toUpperCase();
    const promos = window.ECOCART_PROMOS || {};
    const rule = promos[code];
    if (!rule) {
      return { ok: false, message: 'Invalid demo coupon. Try GREEN10 or ECO100.' };
    }
    const { subtotal } = getCartTotals(null);
    if (subtotal < rule.minSubtotal) {
      return { ok: false, message: `Add ${formatINR(rule.minSubtotal - subtotal)} more to use ${code}.` };
    }
    writeJSON(KEYS.PROMO, code);
    window.dispatchEvent(new CustomEvent('ecocart:cart-updated'));
    return { ok: true, code, message: `Applied ${code}: ${rule.label}` };
  }

  function clearPromoCode() {
    localStorage.removeItem(KEYS.PROMO);
    window.dispatchEvent(new CustomEvent('ecocart:cart-updated'));
  }

  function getCartTotals(promoOverride) {
    const cart = getCart();
    const detailedItems = cart
      .map(entry => {
        const product = getProductById(entry.id);
        if (!product) return null;
        return {
          ...entry,
          product,
          lineTotal: product.price * entry.qty
        };
      })
      .filter(Boolean);

    const subtotal = detailedItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const activeCode = promoOverride === null ? null : (promoOverride || getPromo());
    const promoRule = activeCode && window.ECOCART_PROMOS ? window.ECOCART_PROMOS[activeCode] : null;

    let discount = 0;
    let appliedPromo = null;
    if (promoRule && subtotal >= promoRule.minSubtotal && subtotal > 0) {
      discount = promoRule.type === 'percent'
        ? Math.round((subtotal * promoRule.value) / 100)
        : Math.min(subtotal, promoRule.value);
      appliedPromo = { code: activeCode, ...promoRule };
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = subtotal === 0 ? 0 : (afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE);
    const total = afterDiscount + shipping;
    const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);

    return {
      items: detailedItems,
      count: detailedItems.reduce((s, i) => s + i.qty, 0),
      subtotal,
      discount,
      appliedPromo,
      shipping,
      total,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      remainingForFreeShipping
    };
  }

  /* ---------- Wishlist ---------- */
  function getWishlist() {
    return readJSON(KEYS.WISHLIST, []);
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    let list = getWishlist();
    let added;
    if (list.includes(productId)) {
      list = list.filter(id => id !== productId);
      added = false;
    } else {
      list.push(productId);
      added = true;
    }
    writeJSON(KEYS.WISHLIST, list);
    window.dispatchEvent(new CustomEvent('ecocart:wishlist-updated', { detail: { list, productId, added } }));
    return added;
  }

  /* ---------- Demo Orders ---------- */
  function getOrders() {
    return readJSON(KEYS.ORDERS, []);
  }

  function saveOrder(order) {
    const orders = getOrders();
    orders.unshift(order);
    writeJSON(KEYS.ORDERS, orders);
    return order;
  }

  /* ---------- Demo Profile ---------- */
  const DEFAULT_PROFILE = {
    name: 'Aarav Patel',
    email: 'aarav.demo@ecocart.example',
    phone: '+91 98765 43210',
    address: '42 Greenview Lane, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038'
  };

  function getProfile() {
    return { ...DEFAULT_PROFILE, ...readJSON(KEYS.PROFILE, {}) };
  }

  function saveProfile(profile) {
    writeJSON(KEYS.PROFILE, profile);
    return profile;
  }

  window.EcoCartStore = {
    formatINR,
    getProductById,
    getCategoryById,
    getCart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    getCartCount,
    getPromo,
    applyPromoCode,
    clearPromoCode,
    getCartTotals,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    getOrders,
    saveOrder,
    getProfile,
    saveProfile,
    FREE_SHIPPING_THRESHOLD
  };
})();
